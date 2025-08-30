// Tabs + underline + mostrar carrusel correcto
const tabs = document.querySelectorAll('.tab');
const carousels = {
  calzado: document.getElementById('calzado-carousel'),
  vestuario: document.getElementById('vestuario-carousel'),
};
const underline = document.querySelector('.underline');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const selected = tab.getAttribute('data-categoria');
    for (let key in carousels) {
      carousels[key].classList.add('hidden');
    }
    carousels[selected].classList.remove('hidden');

    // Mover underline a la pestaña activa
    underline.style.left = tab.offsetLeft + 'px';
    underline.style.width = tab.offsetWidth + 'px';
  });
});

// Inicializar underline en la pestaña activa al cargar
window.addEventListener('load', () => {
  const activeTab = document.querySelector('.tab.active');
  underline.style.left = activeTab.offsetLeft + 'px';
  underline.style.width = activeTab.offsetWidth + 'px';
});

// Scroll para el carrusel visible (flechas)
function scrollCarouselVisible(direction = 1) {
  const calzadoCarousel = document.querySelector('#calzado-carousel .carousel');
  const vestuarioCarousel = document.querySelector('#vestuario-carousel .carousel');

  if (!carousels.calzado.classList.contains('hidden')) {
    calzadoCarousel.scrollBy({ left: 200 * direction, behavior: 'smooth' });
  } else {
    vestuarioCarousel.scrollBy({ left: 200 * direction, behavior: 'smooth' });
  }
}
