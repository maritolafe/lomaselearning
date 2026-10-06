// Obtener parámetro id de la URL
function getCursoId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id") || "programacion"; // valor por defecto (ajustado a id real)
}
// Cargar datos del curso
Promise.all([
  fetch("js/cursos_detalle.json").then((res) => res.json()),
  fetch("js/docentes_oferta.json").then((res) => res.json()),
])
  .then(([cursos, docentes]) => {
    const id = getCursoId();
    const curso = cursos.find((c) => c.id === id);
    if (!curso) return;
    const docente = docentes.find((perfil) => perfil.ofertaId === id);
    // Header
    const imagenHeader = curso.imgHeader || curso.img || "fotos/Estudiante en línea con laptop y gráficos azules.png";
    document.getElementById(
      "curso-header"
    ).style.backgroundImage = `url('${imagenHeader}')`;
    document.getElementById("curso-tipo").textContent = curso.tipo || "Oferta";
    document.getElementById("curso-estado").textContent = curso.estado || "Consultar disponibilidad";
    document.getElementById("curso-titulo").textContent = curso.nombre;
    const subtitulo = document.getElementById("curso-subtitulo");
    subtitulo.textContent = curso.subtitulo || "";
    subtitulo.hidden = !curso.subtitulo;
    // Descripción
    document.getElementById("curso-descripcion").textContent =
      curso.descripcion;
    document.getElementById("curso-publico").textContent = curso.publico || "";
    document.getElementById("curso-publico-wrap").hidden = !curso.publico;
    document.getElementById("curso-diferencial").textContent = curso.diferencial || "";
    document.getElementById("curso-diferencial-wrap").hidden = !curso.diferencial;
    // Contenidos
    const ulContenidos = document.getElementById("curso-contenidos");
    ulContenidos.innerHTML = "";
    const contenidos = Array.isArray(curso.contenidos) ? curso.contenidos : [];
    contenidos.forEach((item) => {
      ulContenidos.innerHTML += `<li class='list-group-item bg-light'><span class='me-2'>✔️</span> ${item}</li>`;
    });
    document.getElementById("curso-aprendizaje").hidden = contenidos.length === 0;
    // Info
    document.getElementById("curso-modalidad").textContent = curso.modalidad || "";
    document.getElementById("curso-modalidad-wrap").hidden = !curso.modalidad;
    document.getElementById("curso-duracion").textContent = curso.duracion || "";
    document.getElementById("curso-duracion-wrap").hidden = !curso.duracion;
    document.getElementById("curso-cursada").textContent = curso.cursada || "";
    document.getElementById("curso-cursada-wrap").hidden = !curso.cursada;
    document.getElementById("curso-inicio").textContent = curso.inicio || "A confirmar";
    document.getElementById("curso-inicio-wrap").hidden = !curso.inicio;
    document.getElementById("curso-certificacion").textContent =
      curso.certificacion || "";
    document.getElementById("curso-certificacion-wrap").hidden = !curso.certificacion;
    // Precio y formas de pago
    document.getElementById("curso-precio").textContent = curso.precio || "";
    document.getElementById("curso-precio-section").hidden = !curso.precio;
    const formasPagoDiv = document.getElementById("curso-formas-pago");
    formasPagoDiv.innerHTML = "";
    (curso.formasPago || []).forEach((img) => {
      formasPagoDiv.innerHTML += `<img src='${img}' alt='' height='32' class='me-2'>`;
    });
    // Testimonios
    const testimoniosDiv = document.getElementById("curso-testimonios");
    testimoniosDiv.innerHTML = "";
    const testimonios = Array.isArray(curso.testimonios) ? curso.testimonios : [];
    if (testimonios.length) {
      testimonios.forEach((t) => {
        testimoniosDiv.innerHTML += `<blockquote class='blockquote text-center'><p class='mb-4'>"${t.texto}"</p><footer class='blockquote-footer'>${t.autor}</footer></blockquote>`;
      });
    }
    document.getElementById("curso-testimonios-section").hidden = testimonios.length === 0;
    const seccionDocente = document.getElementById("curso-docente-section");
    seccionDocente.hidden = !docente;
    if (docente) {
      const foto = document.getElementById("docente-foto");
      foto.src = docente.foto;
      foto.alt = `Fotografía ficticia de ${docente.nombre}`;
      foto.onerror = () => {
        foto.onerror = null;
        foto.src = "fotos/Estudiante en línea con laptop y gráficos azules.png";
      };
      document.getElementById("docente-nombre").textContent = docente.nombre;
      document.getElementById("docente-titulo").textContent = docente.titulo;
      document.getElementById("docente-rol").textContent = docente.rol;
      document.getElementById("docente-descripcion").textContent = docente.descripcion;
      document.getElementById("docente-experiencia").textContent = docente.experiencia;

      const llenarLista = (elementoId, elementos) => {
        const lista = document.getElementById(elementoId);
        lista.replaceChildren();
        elementos.forEach((elemento) => {
          const item = document.createElement("li");
          item.textContent = elemento;
          lista.appendChild(item);
        });
      };
      llenarLista("docente-formacion", docente.formacion);
      llenarLista("docente-areas", docente.areasEspecializacion);
    }
    // Setear el nombre del curso en el campo oculto
    document.getElementById("curso-nombre-hidden").value = curso.nombre;
  });
