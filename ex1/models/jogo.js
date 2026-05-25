const mongoose = require('mongoose');

const autorSchema = new mongoose.Schema({
    id: String,
    name: String
}, { _id: false });

const editoraSchema = new mongoose.Schema({
    id: String,
    name: String,
    country: String
}, { _id: false });

const mecanicaSchema = new mongoose.Schema({
    id: String,
    name: String
}, { _id: false });

const premioSchema = new mongoose.Schema({
    id: String,
    name: String,
    year: Number
}, { _id: false });

const jogoSchema = new mongoose.Schema({
  _id: { type: String, required: true }, 
  id: { type: String, required: true }, 
  name: String,
  year: Number,
  category: String,
  minPlayers: Number,
  maxPlayers: Number,
  playingTimeMinutes: Number,
  descriptionEN: String,
  autores: [{ id: String, name: String }],
  editoras: [{ id: String, name: String, country: String }],
  mecanicas: [{ id: String, name: String }],
  premios: [{ id: String, name: String, year: Number }]
}, { versionKey: false, _id: false });

module.exports = mongoose.model('jogo', jogoSchema, 'jogos');