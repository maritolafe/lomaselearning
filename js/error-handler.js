// js/error-handler.js
// Detecta errores comunes y muestra el mensaje adecuado en error.html

// Simulación: puedes lanzar errores desde la consola para probar
// throw new Error('404');
// throw new Error('ECONNREFUSED');

window.addEventListener('DOMContentLoaded', function() {
  // Puedes pasar el tipo de error por query string, por ejemplo: error.html?type=404
  const params = new URLSearchParams(window.location.search);
  const type = params.get('type');
  let title = 'Error';
  let message = 'Ha ocurrido un error inesperado.';
  let icon = '❌';

  if (type === '404') {
    title = 'Error 404';
    message = 'La página que buscas no existe o fue movida.';
    icon = '🚫';
  } else if (type === 'conexion' || type === 'ECONNREFUSED') {
    title = 'Error de Conexión';
    message = 'No se pudo conectar con el servidor. Intenta nuevamente más tarde.';
    icon = '🔌';
  } else if (type === 'timeout') {
    title = 'Tiempo de espera agotado';
    message = 'La operación tardó demasiado. Por favor, recarga la página.';
    icon = '⏰';
  }

  document.getElementById('error-title').textContent = title;
  document.getElementById('error-message').textContent = message;
  document.getElementById('error-icon').textContent = icon;
});
