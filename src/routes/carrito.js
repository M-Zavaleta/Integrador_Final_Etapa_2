const express = require("express");
const router = express.Router();

const { crearCarrito } = require("../controllers/carritoController");

router.post("/", crearCarrito);

module.exports = router;