const express = require('express');
const router = express.Router();
const JogoController = require('../controllers/jogo');

// GET /jogos e GET /jogos?editora=EEEE
router.get('/jogos', (req, res) => {
    if (req.query.editora) {
        JogoController.findByEditora(req.query.editora)
            .then(dados => res.json(dados))
            .catch(erro => res.status(500).json({ erro: erro.message }));
    } else {
        JogoController.list()
            .then(dados => res.json(dados))
            .catch(erro => res.status(500).json({ erro: erro.message }));
    }
});

// GET /autores
router.get('/autores', (req, res) => {
    JogoController.listAutores()
        .then(dados => res.json(dados))
        .catch(erro => res.status(500).json({ erro: erro.message }));
});

// GET /categorias
router.get('/categorias', (req, res) => {
    JogoController.listCategorias()
        .then(dados => res.json(dados))
        .catch(erro => res.status(500).json({ erro: erro.message }));
});

// GET /jogos/:id
router.get('/jogos/:id', (req, res) => {
    JogoController.findById(req.params.id)
        .then(dados => {
            if (dados) res.json(dados);
            else res.status(404).json({ mensagem: "Jogo não encontrado." });
        })
        .catch(erro => res.status(500).json({ erro: erro.message }));
});
// POST /jogos
router.post('/jogos', (req, res) => {
    JogoController.insert(req.body)
        .then(dados => res.status(201).json(dados))
        .catch(erro => res.status(500).json({ erro: erro.message }));
});

// PUT /jogos/:id
router.put('/jogos/:id', (req, res) => {
    JogoController.update(req.params.id, req.body)
        .then(dados => res.json(dados))
        .catch(erro => res.status(500).json({ erro: erro.message }));
});

// DELETE /jogos/:id
router.delete('/jogos/:id', (req, res) => {
    JogoController.remove(req.params.id)
        .then(() => res.status(204).send())
        .catch(erro => res.status(500).json({ erro: erro.message }));
});

module.exports = router;