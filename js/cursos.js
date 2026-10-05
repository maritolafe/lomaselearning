// Cargar cursos desde cursos.json y mostrar tarjetas y paginador
document.addEventListener("DOMContentLoaded", function () {
  fetch("js/cursos_detalle.json")
    .then((res) => res.json())
    .then((data) => {
      cursos = data;
      mostrarCursos(paginaActual);
      crearPaginador();
      cargarOpcionesCurso();
    });
});
let cursos = [];
const cursosPorPagina = 6;
let paginaActual = 1;

function mostrarCursos(pagina) {
  const inicio = (pagina - 1) * cursosPorPagina;
  const fin = inicio + cursosPorPagina;
  const cursosPagina = cursos.slice(inicio, fin);
  const row = document.getElementById("courses-row");
  row.innerHTML = "";

  cursosPagina.forEach((curso, idx) => {
    // Usar datos de cursos_detalle.json para la card
    row.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-4">
        <div class="card h-100 shadow">
          <img src="${curso.img}" class="card-img-top" alt="${curso.titulo}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${curso.titulo}</h5>
            <p class="card-text">${curso.subtitulo || ""}</p>
            <p class="card-text">Duración: ${curso.duracion}</p>
            <button class="btn btn-secondary mt-auto ver-propuesta" data-id="${
              curso.id
            }" data-curso="${curso.titulo}" data-idx="${
              inicio + idx
            }">Ver propuesta</button>
          </div>
        </div>
      </div>
    `;
  });

  // Completar la pagina para conservar la misma distribucion visual.
  const espaciosRestantes = cursosPorPagina - cursosPagina.length;
  for (let i = 0; i < espaciosRestantes; i++) {
    row.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-4 curso-invisible" aria-hidden="true">
        <div class="card h-100" aria-hidden="true"></div>
      </div>
    `;
  }

  // Agregar eventos para los botones "Ver propuesta"
  setTimeout(() => {
    const botonesPropuesta = document.querySelectorAll(".ver-propuesta");
    botonesPropuesta.forEach((boton) => {
      boton.addEventListener("click", function () {
        const idCurso = this.getAttribute("data-id");
        // Redirigir a index2.html y pasar el id del curso por query string
        window.location.href = `index2.html?id=${encodeURIComponent(idCurso)}`;
      });
    });
  }, 100);
}

function crearPaginador() {
  const totalPaginas = Math.ceil(cursos.length / cursosPorPagina);
  const paginador = document.getElementById("courses-pagination");
  paginador.innerHTML = "";
  for (let i = 1; i <= totalPaginas; i++) {
    paginador.innerHTML += `
      <li class="page-item${i === paginaActual ? " active" : ""}">
        <a class="page-link" href="#">${i}</a>
      </li>
    `;
  }
  // Eventos
  Array.from(paginador.querySelectorAll("a")).forEach((a, idx) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      paginaActual = idx + 1;
      mostrarCursos(paginaActual);
      crearPaginador();
    });
  });
}

// Cargar opciones del select de cursos
function cargarOpcionesCurso() {
  const selectCurso = document.getElementById("curso");
  if (!selectCurso) return;

  // Limpiar opciones existentes (excepto la primera)
  selectCurso.innerHTML = '<option value="">Selecciona un curso</option>';

  // Agregar opciones para cada curso
  cursos.forEach((curso) => {
    const option = document.createElement("option");
    option.value = curso.titulo;
    option.textContent = curso.titulo;
    selectCurso.appendChild(option);
  });
}

// Función para seleccionar curso automáticamente
function seleccionarCurso(nombreCurso) {
  const selectCurso = document.getElementById("curso");
  if (selectCurso) {
    selectCurso.value = nombreCurso;
  }
}
