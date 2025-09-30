'use strict';

// Inicializa filtros y aplica filtro inicial desde ?cat
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    function applyFilter(filter) {
      // Actualiza estado activo de los botones
      filterButtons.forEach(btn => {
        const btnFilter = btn.getAttribute('data-filter');
        if (filter === 'all' || btnFilter === filter) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });

      // Muestra/Oculta productos
      productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    }

    // Click en botones de filtro
    filterButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        const filter = this.getAttribute('data-filter');
        // Desactivar todos y activar el actual
        filterButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        applyFilter(filter);
        // Actualizar URL sin recargar
        const url = new URL(window.location.href);
        if (filter === 'all') {
          url.searchParams.delete('cat');
        } else {
          url.searchParams.set('cat', filter);
        }
        window.history.replaceState({}, '', url.toString());
      });
    });

    // Leer parámetro ?cat
    const urlParams = new URLSearchParams(window.location.search);
    const allowed = new Set(['electronica', 'joyeria', 'ropa-hombre', 'ropa-mujer']);
    const initial = urlParams.get('cat');
    const filterToApply = allowed.has(initial) ? initial : 'all';

    applyFilter(filterToApply);
  });
})();
