// =============================================
// main.js · Comportamiento de la landing page
// =============================================

// Avisa al CSS que JavaScript está activo.
document.documentElement.classList.add('js');

// 1. Año automático en el pie de página
const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

// 1b. Menú plegable en el celular
const cabecera = document.querySelector('.site-header');
const botonMenu = document.querySelector('.menu-toggle');
if (cabecera && botonMenu) {
  botonMenu.addEventListener('click', function () {
    const abierto = cabecera.classList.toggle('open');
    botonMenu.setAttribute('aria-expanded', abierto ? 'true' : 'false');
  });
  // Al tocar un enlace del menú, se cierra
  cabecera.querySelectorAll('.nav a').forEach(function (enlace) {
    enlace.addEventListener('click', function () {
      cabecera.classList.remove('open');
      botonMenu.setAttribute('aria-expanded', 'false');
    });
  });
}

// 2. Las secciones aparecen suavemente al bajar por la página
const secciones = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.1 });
  secciones.forEach(function (seccion) { observador.observe(seccion); });
} else {
  secciones.forEach(function (seccion) { seccion.classList.add('visible'); });
}

// 3. Preguntas frecuentes: abrir y cerrar cada respuesta
document.querySelectorAll('.faq-q').forEach(function (boton) {
  boton.addEventListener('click', function () {
    const abierta = boton.getAttribute('aria-expanded') === 'true';
    // Cierra todas las preguntas
    document.querySelectorAll('.faq-q').forEach(function (otro) {
      otro.setAttribute('aria-expanded', 'false');
      document.getElementById(otro.getAttribute('aria-controls')).hidden = true;
    });
    // Abre la que se tocó (si estaba cerrada)
    if (!abierta) {
      boton.setAttribute('aria-expanded', 'true');
      document.getElementById(boton.getAttribute('aria-controls')).hidden = false;
    }
  });
});

// 4. Filtros por categoría (menú o catálogo)
const filtros = document.querySelectorAll('.filter');
filtros.forEach(function (filtro) {
  filtro.addEventListener('click', function () {
    const categoria = filtro.dataset.cat;
    filtros.forEach(function (f) { f.setAttribute('aria-pressed', 'false'); });
    filtro.setAttribute('aria-pressed', 'true');
    document.querySelectorAll('[data-item]').forEach(function (item) {
      const mostrar = categoria === 'todo' || item.dataset.item === categoria;
      item.classList.toggle('is-hidden', !mostrar);
    });
  });
});

// 5. Formulario de contacto: arma el mensaje y abre WhatsApp
const formulario = document.getElementById('contact-form');
if (formulario) {
  formulario.addEventListener('submit', function (event) {
    event.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const servicio = document.getElementById('servicio').value;
    const mensaje = document.getElementById('mensaje').value.trim();
    const acepta = document.getElementById('datos').checked;
    const error = document.getElementById('form-error');

    if (!nombre || !telefono || !acepta) {
      error.textContent = 'Por favor escribe tu nombre, tu teléfono y acepta el tratamiento de datos.';
      error.hidden = false;
      return;
    }
    error.hidden = true;

    const texto = 'Hola, soy ' + nombre + ' (' + telefono + '). Necesito: ' + servicio + '. ' + mensaje;
    window.open('https://wa.me/573000000000?text=' + encodeURIComponent(texto), '_blank');
  });
}
