// Cargar cursos desde cursos.json y mostrar tarjetas y paginador
document.addEventListener("DOMContentLoaded", function () {
  fetch("js/cursos_detalle.json")
    .then((res) => res.json())
    .then((data) => {
      cursos = data;
      mostrarCursos(paginaActual);
      crearPaginador();
      cargarOpcionesCurso();
      actualizarEstadisticas(data);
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
    const imagen = curso.img || "fotos/Estudiante en línea con laptop y gráficos azules.png";
    const resumen = curso.subtitulo || curso.descripcion || "";
    const detalles = [curso.modalidad, curso.duracion, curso.cursada]
      .filter(Boolean)
      .join(" · ");
    row.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-4">
        <div class="card h-100 shadow">
          <img src="${imagen}" class="card-img-top" alt="${curso.nombre}" loading="lazy">
          <div class="card-body d-flex flex-column">
            <div class="d-flex flex-wrap gap-2 mb-2">
              <span class="badge text-bg-primary">${curso.tipo}</span>
              ${curso.estado ? `<span class="badge text-bg-light text-wrap text-start">${curso.estado}</span>` : ""}
            </div>
            <h5 class="card-title">${curso.nombre}</h5>
            <p class="card-text">${resumen}</p>
            ${detalles ? `<p class="card-text small text-muted">${detalles}</p>` : ""}
            <button class="btn btn-secondary mt-auto ver-propuesta" data-id="${
              curso.id
            }" data-curso="${curso.nombre}" data-idx="${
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
    option.value = curso.nombre;
    option.textContent = curso.nombre;
    selectCurso.appendChild(option);
  });
}

function actualizarEstadisticas(ofertas) {
  const formato = new Intl.NumberFormat("es-AR");
  const cantidadDiplomaturas = ofertas.filter(
    (oferta) => oferta.tipo === "Diplomatura"
  ).length;
  const cantidadCursos = ofertas.filter(
    (oferta) => oferta.tipo === "Curso"
  ).length;

  document.getElementById("stat-diplomaturas").textContent =
    formato.format(cantidadDiplomaturas);
  document.getElementById("stat-cursos").textContent =
    formato.format(cantidadCursos);

  fetch("js/estadisticas.json")
    .then((res) => res.json())
    .then((estadisticas) => {
      const alumnos = estadisticas.resumenGeneral?.totalUsuarios;
      if (Number.isFinite(alumnos)) {
        document.getElementById("stat-alumnos").textContent =
          formato.format(alumnos);
      }
    })
    .catch(() => {
      document.getElementById("stat-alumnos").textContent = "—";
    });
}

// Función para seleccionar curso automáticamente
function seleccionarCurso(nombreCurso) {
  const selectCurso = document.getElementById("curso");
  if (selectCurso) {
    selectCurso.value = nombreCurso;
  }
}
