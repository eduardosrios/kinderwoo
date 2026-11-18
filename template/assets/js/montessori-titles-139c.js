(() => {
  'use strict';

  const section = document.querySelector('#montessori-method-139c');
  if (!section || !window.matchMedia('(min-width: 992px)').matches) return;

  const textMetrics = document.createElement('canvas').getContext('2d');

  // SVGs have no viewBox: one text unit stays one CSS pixel at every circle size.
  const updateTitle = card => {
    const svg = card.querySelector('.montessori-wave__title svg');
    const path = svg.querySelector('path');
    const text = svg.querySelector('text');
    const textStyle = getComputedStyle(text);
    const gap = 1.5 * parseFloat(getComputedStyle(document.documentElement).fontSize);
    textMetrics.font = `${textStyle.fontWeight} ${textStyle.fontSize} ${textStyle.fontFamily}`;
    const descent = textMetrics.measureText(text.textContent.toUpperCase()).actualBoundingBoxDescent;
    const center = card.getBoundingClientRect().width / 2;
    const radius = center + gap + descent;
    const middle = svg.dataset.titleSide === 'left' ? 237.5 : 302.5;
    const point = degrees => {
      const angle = degrees * Math.PI / 180;
      return `${(center + radius * Math.cos(angle)).toFixed(3)} ${(center + radius * Math.sin(angle)).toFixed(3)}`;
    };
    path.setAttribute('d', `M ${point(middle - 60)} A ${radius} ${radius} 0 0 1 ${point(middle + 60)}`);
    card.style.setProperty('--title-top', `${text.getBoundingClientRect().top - card.getBoundingClientRect().top}px`);
  };

  const cards = [...section.querySelectorAll('.montessori-wave__card')];
  const observer = new ResizeObserver(entries => entries.forEach(entry => updateTitle(entry.target)));
  cards.forEach(card => {
    updateTitle(card);
    observer.observe(card);
  });
  document.fonts.ready.then(() => cards.forEach(updateTitle));
})();
