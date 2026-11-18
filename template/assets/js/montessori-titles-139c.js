(() => {
  'use strict';

  const section = document.querySelector('#montessori-method-139c');
  if (!section || !window.matchMedia('(min-width: 992px)').matches) return;

  // SVGs have no viewBox: one text unit stays one CSS pixel at every circle size.
  const updateTitle = card => {
    const svg = card.querySelector('.montessori-wave__title svg');
    const path = svg.querySelector('path');
    const center = card.getBoundingClientRect().width / 2;
    const radius = center + 12;
    const middle = svg.dataset.titleSide === 'left' ? 237.5 : 302.5;
    const point = degrees => {
      const angle = degrees * Math.PI / 180;
      return `${(center + radius * Math.cos(angle)).toFixed(3)} ${(center + radius * Math.sin(angle)).toFixed(3)}`;
    };
    path.setAttribute('d', `M ${point(middle - 60)} A ${radius} ${radius} 0 0 1 ${point(middle + 60)}`);
  };

  const cards = [...section.querySelectorAll('.montessori-wave__card')];
  const observer = new ResizeObserver(entries => entries.forEach(entry => updateTitle(entry.target)));
  cards.forEach(card => {
    updateTitle(card);
    observer.observe(card);
  });
})();
