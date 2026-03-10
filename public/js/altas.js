const form = document.getElementById("altaForm");

form.addEventListener("submit", async (e) => {

  e.preventDefault();

  const producto = {
    nombre: document.getElementById("nombre").value,
    marca: document.getElementById("marca").value,
    precio: document.getElementById("precio").value,
    stock: document.getElementById("stock").value,
    categoria: document.getElementById("categoria").value,
    tipo: document.getElementById("tipo").value,
    sabor: document.getElementById("sabor").value,
    peso: document.getElementById("peso").value,
    descripcion: document.getElementById("descripcion").value,
    imagen: document.getElementById("imagen").value
  };

  try {

    const res = await fetch("http://localhost:3000/api/productos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(producto)
    });

    const data = await res.json();

    alert("Producto creado correctamente");

    form.reset();

  } catch (error) {

    console.error(error);

  }

});