const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Livro = require('./models/livro');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://mongo:27017/livraria')
    .then(() => console.log('Conectado ao MongoDB'))
    .catch(err => console.error(err));

app.get('/api/livros', async (req, res) => {
    let query = req.query.search ? { $or: [{ titulo: new RegExp(req.query.search, 'i') }, { autor: new RegExp(req.query.search, 'i') }] } : {};
    const livros = await Livro.find(query);
    res.json(livros);
});

app.post('/api/livros', async (req, res) => {
    const novo = new Livro(req.body);
    res.status(201).json(await novo.save());
});

app.put('/api/livros/:id', async (req, res) => {
    res.json(await Livro.findByIdAndUpdate(req.params.id, { lido: req.body.lido }, { new: true }));
});

app.delete('/api/livros/:id', async (req, res) => {
    await Livro.findByIdAndDelete(req.params.id);
    res.status(204).send();
});

app.listen(19020, () => console.log('API running on port 19020'));