// Cambia el color de fondo del cuerpo
function cambiarColor() {
  document.body.style.backgroundColor = "#d0f0c0"; // verde claro
}

// Muestra un mensaje en el elemento con id "mensaje"
function mostrarMensaje() {
  document.getElementById("mensaje").innerText = "¡Este es un mensaje dinámico!";
}

// Oculta el elemento con id "mensaje"
function ocultarElemento() {
  document.getElementById("mensaje").style.display = "none";
}

// Muestra el elemento con id "mensaje"
function mostrarElemento() {
  document.getElementById("mensaje").style.display = "block";
}

// Toma el valor del input y lo muestra como saludo
function mostrarNombre() {
  const nombre = document.getElementById("nombreInput").value;
  const saludo = document.getElementById("saludo");
  if (nombre.trim() === "") {
    saludo.innerText = "Por favor, escribe tu nombre.";
    saludo.classList.add("text-danger");
  } else {
    saludo.innerText = `Hola, ${nombre}! Bienvenido a mi página.`;
    saludo.classList.remove("text-danger");
    saludo.classList.add("text-success");
  }
}