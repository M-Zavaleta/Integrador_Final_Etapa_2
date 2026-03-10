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

function mostrarProductos(productos) {

  contenedor.innerHTML = "";

  productos.forEach(producto => {

    const card = document.createElement("div");

    card.classList.add("producto-card");

    card.innerHTML = `
    
      <img src="${producto.imagen}" alt="${producto.nombre}">

      <h3>${producto.nombre}</h3>

      <p class="marca">${producto.marca}</p>

      <p class="precio">$${producto.precio}</p>

      <button class="btn-carrito">Agregar al carrito</button>

    `;

    const boton = card.querySelector(".btn-carrito");

    boton.addEventListener("click", () => {
      agregarAlCarrito(producto);
    });

    contenedor.appendChild(card);

  });

}

cargarProductos();

function agregarAlCarrito(producto) {

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  carrito.push(producto);

  localStorage.setItem("carrito", JSON.stringify(carrito));

  alert("Producto agregado al carrito");

}