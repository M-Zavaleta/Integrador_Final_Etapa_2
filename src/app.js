const express = require("express")
const cors = require("cors")

const productosRoutes = require("./routes/productos")
const carritoRoutes = require("./routes/carrito")

const app = express()

// middlewares
app.use(cors())
app.use(express.json())

// rutas
app.use("/api/productos", productosRoutes)
app.use("/api/carrito", carritoRoutes)


app.get("/", (req,res)=>{
    res.send("Servidor funcionando")
})

module.exports = app