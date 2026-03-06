const Carrito = require("../models/Carrito");

const crearCarrito = async (req, res) => {
  try {

    const productos = req.body;

    console.log("Carrito recibido desde frontend:");
    console.log(productos);

    const nuevoCarrito = new Carrito({
      productos
    });

    const carritoGuardado = await nuevoCarrito.save();

    res.status(201).json({
      mensaje: "Carrito recibido correctamente",
      carrito: carritoGuardado
    });

  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

module.exports = {
  crearCarrito
};