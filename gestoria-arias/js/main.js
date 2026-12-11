/* =========================================================
   Gestoría Arias — Funciones de la página
   1. Formulario de contacto: arma el mensaje y abre WhatsApp.
   2. El botón de enviar solo se activa al aceptar el tratamiento de datos.
   ========================================================= */

const WHATSAPP = '573112222047';

const formulario = document.getElementById('formulario');
const acepta = document.getElementById('acepta');
const enviar = document.getElementById('enviar');
const aviso = document.getElementById('aviso');

// Activa o desactiva el botón según la casilla de autorización
function revisarAutorizacion() {
  enviar.disabled = !acepta.checked;
  aviso.hidden = acepta.checked;
}
acepta.addEventListener('change', revisarAutorizacion);
revisarAutorizacion();

// Arma el mensaje con los datos del formulario y abre WhatsApp
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  if (!acepta.checked) return;

  const valor = (id) => document.getElementById(id).value.trim();
  const nombre = valor('nombre') || '[nombre]';
  const telefono = valor('telefono');
  const municipio = valor('municipio');
  const tipo = valor('tipo');
  const servicio = valor('servicio');
  const mensaje = valor('mensaje');

  let texto = 'Hola Jairo, soy ' + nombre;
  if (telefono) texto += ' (tel. ' + telefono + ')';
  texto += '.';
  if (tipo !== 'no aplica') {
    texto += ' Tengo un predio ' + tipo + (municipio ? ' en ' + municipio : '') + '.';
  } else if (municipio) {
    texto += ' Soy de ' + municipio + '.';
  }
  texto += ' Necesito: ' + servicio + '.';
  if (mensaje) texto += ' ' + mensaje;

  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
});
