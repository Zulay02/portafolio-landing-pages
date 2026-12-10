// =============================================
// main.js · Comportamiento de la landing page
// =============================================

// Avisa al CSS que JavaScript está activo.
// Si el JavaScript no carga, las secciones se ven normales igual.
document.documentElement.classList.add('js');

// 1. Año automático en el pie de página
const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

// 1b. Menú plegable en el celular
const cabecera = document.querySelector('header');
const botonMenu = document.querySelector('.menu-toggle');
if (cabecera && botonMenu) {
  botonMenu.addEventListener('click', function () {
    const abierto = cabecera.classList.toggle('open');
    botonMenu.setAttribute('aria-expanded', abierto ? 'true' : 'false');
  });
  cabecera.querySelectorAll('nav a').forEach(function (enlace) {
    enlace.addEventListener('click', function () {
      cabecera.classList.remove('open');
      botonMenu.setAttribute('aria-expanded', 'false');
    });
  });
}

// 2. Desplazamiento suave al hacer clic en los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    const destino = document.querySelector(link.getAttribute('href'));
    if (destino) {
      event.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// 3. Las secciones aparecen suavemente al bajar por la página
const secciones = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });

  secciones.forEach(function (seccion) {
    observador.observe(seccion);
  });
} else {
  // Navegadores antiguos: mostrar todo de una vez
  secciones.forEach(function (seccion) {
    seccion.classList.add('visible');
  });
}
