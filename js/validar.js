// Validación del formulario de mensajería (seccion4)
// Espera a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", function () {
  // Obtiene el formulario por su id
  const form = document.getElementById("consultaForm");
  if (!form) return; // Si no existe el formulario, no hace nada

  // Evento al enviar el formulario
  form.addEventListener("submit", function (e) {
    let valido = true; // Variable para saber si el formulario es válido
    // Recorre los campos requeridos para validar
    ["nombre", "email", "curso", "celular", "mensaje"].forEach((id) => {
      const campo = document.getElementById(id); // Obtiene el input
      const feedback = campo.nextElementSibling; // Mensaje de error

      // El celular es opcional; solo se valida si fue completado.
      if (id === "celular" && !campo.value.trim()) {
        campo.classList.remove("is-invalid");
        return;
      }

      // Si el campo está vacío
      if (!campo.value.trim()) {
        campo.classList.add("is-invalid"); // Marca el campo en rojo
        feedback.textContent = "Campo incompleto";
        valido = false;
      // Si el campo es email y el formato es incorrecto
      } else if (id === "email" && !/^\S+@\S+\.\S+$/.test(campo.value.trim())) {
        campo.classList.add("is-invalid");
        feedback.textContent = "Email inválido";
        valido = false;
      // Si el campo es celular y el formato es incorrecto
      } else if (
        id === "celular" &&
        !/^([0-9\s\-\+]{8,15})$/.test(campo.value.trim())
      ) {
        campo.classList.add("is-invalid");
        feedback.textContent = "Campo incompleto";
        valido = false;
      } else {
        // Si el campo es válido, quita el error
        campo.classList.remove("is-invalid");
        feedback.textContent = "Campo incompleto";
      }
    });

    // Si hay algún campo inválido, previene el envío
    if (!valido) {
      e.preventDefault();
    }
    // Si es válido, el formulario se enviará normalmente
  });

  // Evento para quitar el error al escribir en los campos
  ["nombre", "email", "curso", "celular", "mensaje"].forEach((id) => {
    const campo = document.getElementById(id);
    const feedback = campo.nextElementSibling;
    campo.addEventListener("input", function () {
      if (id === "celular" && !campo.value.trim()) {
        campo.classList.remove("is-invalid");
        return;
      }

      if (campo.value.trim()) {
        // Si el campo es email, valida el formato
        if (id === "email") {
          if (/^\S+@\S+\.\S+$/.test(campo.value.trim())) {
            campo.classList.remove("is-invalid");
            feedback.textContent = "Campo incompleto";
          }
        // Si el campo es celular, valida el formato
        } else if (id === "celular") {
          if (/^([0-9\s\-\+]{8,15})$/.test(campo.value.trim())) {
            campo.classList.remove("is-invalid");
            feedback.textContent = "Campo incompleto";
          }
        } else {
          // Para los demás campos, solo quita el error si hay texto
          campo.classList.remove("is-invalid");
        }
      }
    });

    if (campo.tagName === "SELECT") {
      campo.addEventListener("change", function () {
        if (campo.value.trim()) campo.classList.remove("is-invalid");
      });
    }
  });
});
