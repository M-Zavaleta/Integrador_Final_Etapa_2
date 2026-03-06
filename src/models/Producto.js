const mongoose = require("mongoose");

const productoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  marca: {
    type: String,
    required: true
  },
  precio: {
    type: Number,
    required: true
  },
  stock: {
    type: Number,
    required: true
  },
  categoria: {
    type: String
  },
  descripcion: {
    type: String
  },
  imagen: {
    type: String
  },
  peso: {
    type: String
  },
  sabor: {
    type: String
  },
  tipo: {
    type: String
  }
});

module.exports = mongoose.model("Producto", productoSchema);