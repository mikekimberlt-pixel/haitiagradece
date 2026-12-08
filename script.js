[script.js](https://github.com/user-attachments/files/36022116/script.js)
const header = document.querySelector('header');
const texto2 = document.querySelector('.texto2');

window.addEventListener('scroll', () => {
  // Distancia actual desde arriba de la pantalla hasta texto2
  const distanciaActual = texto2.getBoundingClientRect().top;
  
  // Distancia total desde el inicio de la página hasta texto2
  const distanciaTotal = texto2.offsetTop;

  // Calcula un porcentaje entre 1 (totalmente visible) y 0 (invisible)
  let opacidad = distanciaActual / distanciaTotal;

  // Evita valores menores a 0 o mayores a 1
  opacidad = Math.max(0, Math.min(1, opacidad));

  header.style.opacity = opacidad;

  // Desactiva clics en el header cuando ya es casi invisible
  if (opacidad <= 0.05) {
    header.style.pointerEvents = 'none';
  } else {
    header.style.pointerEvents = 'auto';
  }
});

const contenedorBajar = document.querySelector('.contenedor-bajar');
const texto7 = document.querySelector('.texto7');

window.addEventListener('scroll', () => {
  const posicionTexto7 = texto7.getBoundingClientRect().top;

  // Cuando texto7 llega cerca de la parte superior de la pantalla, se oculta
  if (posicionTexto7 <= 150) {
    contenedorBajar.style.opacity = '0';
    contenedorBajar.style.pointerEvents = 'none';
  } else {
    contenedorBajar.style.opacity = '1';
    contenedorBajar.style.pointerEvents = 'auto';
  }
});
