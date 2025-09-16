function abrirCarta() {
  const carta = document.querySelector('.carta-animada');
  const interior = document.getElementById('contenidoCarta');
  
  carta.classList.add('abierta');
  setTimeout(() => {
    interior.classList.remove('oculto');
  }, 1000);
}

function toggleGaleria() {
  const galeria = document.getElementById('galeria');
  galeria.classList.toggle('oculto');
}
