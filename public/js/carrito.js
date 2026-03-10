const contenedor = document.getElementById("carritoProductos");
const totalElemento = document.getElementById("totalCarrito");

function cargarCarrito() {

  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  contenedor.innerHTML = "";

  let total = 0;

  carrito.forEach((producto, index) => {

    total += producto.precio;

    const item = document.createElement("div");

    item.classList.add("carrito-item");

    item.innerHTML = `
      <img src="${producto.imagen}" width="80">

      <div>
        <h3>${producto.nombre}</h3>
        <p>${producto.marca}</p>
        <p>$${producto.precio}</p>
      </div>

      <button onclick="eliminarProducto(${index})">
        Eliminar
      </button>
    `;

    contenedor.appendChild(item);

  });

  totalElemento.textContent = total;

}

cargarCarrito();

function eliminarProducto(index) {

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  carrito.splice(index, 1);

  localStorage.setItem("carrito", JSON.stringify(carrito));

  cargarCarrito();

}

function vaciarCarrito() {

  localStorage.removeItem("carrito");

  cargarCarrito();

}

function finalizarCompra() {

  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  if (carrito.length === 0) {

    alert("Tu carrito está vacío");

    return;

  }

  alert("Compra realizada con éxito 💪");

  localStorage.removeItem("carrito");

  cargarCarrito();

}