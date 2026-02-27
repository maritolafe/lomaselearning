// js/validar2.js

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("form-contacto");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    let valido = true;
    // Limpiar estados previos
    form.querySelectorAll(".form-control").forEach((input) => {
      input.classList.remove("is-invalid", "is-valid");
    });

    // Validar campos requeridos
    ["nombre", "email", "mensaje"].forEach((id) => {
      const campo = document.getElementById(id);
      if (!campo.value.trim()) {
        campo.classList.add("is-invalid");
        valido = false;
      } else {
        campo.classList.add("is-valid");
      }
    });

    if (!valido) {
      e.preventDefault();
    }
    // Si es válido, el formulario se enviará normalmente
  });

  // Quitar mensaje de error al escribir
  ["nombre", "email", "mensaje"].forEach((id) => {
    const campo = document.getElementById(id);
    if (!campo) return;
    campo.addEventListener("input", function () {
      if (campo.value.trim()) {
        campo.classList.remove("is-invalid");
      }
    });
  });
});
