function mostrarMensaje() {
  alert("¡Gracias por visitar nuestro sitio de turismo!");
}

function enviarFormulario(event) {
  event.preventDefault();
  document.getElementById("respuesta").textContent =
    "¡Gracias! El formulario se completó correctamente (es una demostración).";
}