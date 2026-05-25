const express = require('express');
const mongoose = require('mongoose');
const swaggerUi = require('swagger-ui-express'); 
const swaggerDocument = require('./swagger.json');
const jogosRouter = require('./routes/jogos');

const app = express();
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const mongoURI = process.env.MONGO_URI || 'mongodb://mongoEW:27017/jogostabuleiro';

mongoose.connect(mongoURI)
  .then(() => console.log('Ligação ao MongoDB (mongoEW) estabelecida.'))
  .catch(erro => console.error('Erro de ligação ao MongoDB:', erro));

app.use('/', jogosRouter);

const PORT = 17000;
app.listen(PORT, () => {
    console.log(`API a correr na porta ${PORT}`);
    console.log(`Interface Swagger disponível em http://localhost:${PORT}/api-docs`);
});