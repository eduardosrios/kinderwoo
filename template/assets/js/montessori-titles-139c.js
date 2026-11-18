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
    const gap = 1.25 * parseFloat(getComputedStyle(document.documentElement).fontSize);
    textMetrics.font = `${textStyle.fontWeight} ${textStyle.fontSize} ${textStyle.fontFamily}`;
    const metrics = textMetrics.measureText(text.textContent.toUpperCase());
    const center = card.getBoundingClientRect().width / 2;
    const radiusOffset = parseFloat(getComputedStyle(card).getPropertyValue('--title-radius-offset')) || 0;
    const radius = center + gap + metrics.actualBoundingBoxDescent + radiusOffset;
    const middle = svg.dataset.titleSide === 'left' ? 237.5 : 302.5;
    const point = degrees => {
      const angle = degrees * Math.PI / 180;
      return `${(center + radius * Math.cos(angle)).toFixed(3)} ${(center + radius * Math.sin(angle)).toFixed(3)}`;
    };
    path.setAttribute('d', `M ${point(middle - 60)} A ${radius} ${radius} 0 0 1 ${point(middle + 60)}`);
    // Place the counter along the title's outward normal, not above its bounding box.
    const angle = middle * Math.PI / 180;
    const counterRadius = card.querySelector('.montessori-wave__counter').offsetWidth / 2;
    const counterDistance = radius + metrics.actualBoundingBoxAscent + gap + counterRadius;
    card.style.setProperty('--counter-x', `${center + counterDistance * Math.cos(angle)}px`);
    card.style.setProperty('--counter-y', `${center + counterDistance * Math.sin(angle)}px`);
  };

  const cards = [...section.querySelectorAll('.montessori-wave__card')];
  const observer = new ResizeObserver(entries => entries.forEach(entry => updateTitle(entry.target)));
  cards.forEach(card => {
    updateTitle(card);
    observer.observe(card);
  });
  document.fonts.ready.then(() => cards.forEach(updateTitle));
})();
