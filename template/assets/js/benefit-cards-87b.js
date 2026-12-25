(() => {
  'use strict';

  const section = document.querySelector('[data-reference-section="87b"]');
  if (!section || !window.matchMedia('(min-width: 992px)').matches) return;

  const cards = [...section.querySelectorAll('.safe-space__grid article')];
  const select = current => {
    cards.forEach(card => card.classList.toggle('is-current', card === current));
  };

  select(cards[1]);
  cards.forEach(card => {
    card.addEventListener('pointerenter', () => select(card));
    card.addEventListener('focusin', () => select(card));
  });
})();
