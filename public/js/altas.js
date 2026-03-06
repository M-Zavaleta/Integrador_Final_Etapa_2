const form = document.getElementById("altaForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const producto = {
    nombre: document.getElementById("nombre").value,
    precio: document.getElementById("precio").value,
    descripcion: document.getElementById("descripcion").value,
    imagen: document.getElementById("imagen").value
  };

  try {

    const response = await fetch("http://localhost:3000/api/productos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(producto)
    });

    const data = await response.json();

    alert("Producto creado correctamente");

    form.reset();

  } catch (error) {

    console.error(error);
    alert("Error al crear producto");

  }
});