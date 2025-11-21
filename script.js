// Índice actual del carrusel
let indice = 0;

// Función para mover el carrusel
function moverCarrusel(direccion) {
  const carrusel = document.querySelector(".carrusel-imagenes");
  const total = carrusel.children.length;

  indice += direccion;

  if (indice < 0) {
    indice = total - 1;
  } else if (indice >= total) {
    indice = 0;
  }

  carrusel.style.transform = `translateX(${-indice * 100}%)`;
}

// Añadir event listeners para los botones si los hay
window.addEventListener("DOMContentLoaded", () => {
  const btnPrev = document.querySelector(".carrusel .prev");
  const btnNext = document.querySelector(".carrusel .next");

  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      moverCarrusel(-1);
    });
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      moverCarrusel(1);
    });
  }

  // Opcional: que empiece mostrando la primera imagen
  moverCarrusel(0);
});

// Cambio automático cada 4 segundos
setInterval(() => {
  moverCarrusel(1);
}, 4000);