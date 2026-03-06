const contenedor = document.getElementById("contenedor-productos");

async function cargarProductos() {

  try {

    const respuesta = await fetch("http://localhost:3000/api/productos");

    const productos = await respuesta.json();

    mostrarProductos(productos);

  } catch (error) {
    console.error("Error cargando productos:", error);
  }

}

cargarProductos();