// Script para manejar el campo oculto del formulario
document.addEventListener('DOMContentLoaded', function() {
  // Obtener parámetro id de la URL
  function getCursoId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id") || "programacion-web"; // valor por defecto
  }

  // Cargar datos del curso
  fetch("js/cursos_detalle.json")
    .then((res) => res.json())
    .then((cursos) => {
      const id = getCursoId();
      const curso = cursos.find((c) => c.id === id);
      if (!curso) return;
      
      // Header
      document.getElementById(
        "curso-header"
      ).style.backgroundImage = `url('${curso.imgHeader}')`;
      document.getElementById("curso-titulo").textContent = curso.nombre;
      document.getElementById("curso-subtitulo").textContent = curso.subtitulo;
      
      // Descripción
      document.getElementById("curso-descripcion").textContent = curso.descripcion;
      document.getElementById("curso-publico").textContent = curso.publico;
      document.getElementById("curso-diferencial").textContent = curso.diferencial;
      
      // Contenidos
      const ulContenidos = document.getElementById("curso-contenidos");
      ulContenidos.innerHTML = "";
      curso.contenidos.forEach((item) => {
        ulContenidos.innerHTML += `<li class='list-group-item bg-light'><span class='me-2'>✔️</span> ${item}</li>`;
      });
      
      // Info
      document.getElementById("curso-modalidad").textContent = curso.modalidad;
      document.getElementById("curso-duracion").textContent = curso.duracion;
      document.getElementById("curso-inicio").textContent = curso.estado;
      document.getElementById("curso-certificacion").textContent = curso.certificacion;
      
      // Precio y formas de pago
      document.getElementById("curso-precio").textContent = curso.precio;
      const formasPagoDiv = document.getElementById("curso-formas-pago");
      formasPagoDiv.innerHTML = "";
      curso.formasPago.forEach((img) => {
        formasPagoDiv.innerHTML += `<img src='${img}' alt='' height='32' class='me-2'>`;
      });
      
      // Testimonios
      const testimoniosDiv = document.getElementById("curso-testimonios");
      testimoniosDiv.innerHTML = "";
      if (curso.testimonios && curso.testimonios.length) {
        curso.testimonios.forEach((t) => {
          testimoniosDiv.innerHTML += `<blockquote class='blockquote text-center'><p class='mb-4'>"${t.texto}"</p><footer class='blockquote-footer'>${t.autor}</footer></blockquote>`;
        });
      }
      
      // Setear el nombre del curso en el campo oculto
      document.getElementById("curso-nombre-hidden").value = curso.nombre;
    })
    .catch(error => {
      console.error('Error al cargar los datos del curso:', error);
    });
}); 