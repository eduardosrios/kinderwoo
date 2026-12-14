(() => {
  'use strict';

  const ribbon = document.querySelector('.hero-h0-ribbon__art');
  if (!ribbon) return;

  const badges = [...ribbon.querySelectorAll('.hero-h0-ribbon__badge')];
  const colors = badges.map(badge => badge.style.getPropertyValue('--ribbon-badge-color'));
  for (let index = colors.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [colors[index], colors[other]] = [colors[other], colors[index]];
  }
  badges.forEach((badge, index) => badge.style.setProperty('--ribbon-badge-color', colors[index]));

  const svg = ribbon.querySelector('svg');
  const path = svg.querySelector('defs path');
  const textPath = svg.querySelector('textPath');
  const animation = svg.querySelector('animate');
  const phrase = `${textPath.textContent.trim()} • `;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setMotion() {
    if (reducedMotion.matches) animation.endElement();
    else animation.beginElement();
  }

  document.fonts.ready.then(() => {
    const observer = new ResizeObserver(([entry]) => {
      if (!entry.contentRect.width) return;
      observer.disconnect();

      textPath.textContent = phrase.repeat(2);
      const phraseLength = textPath.getComputedTextLength() / 2;
      if (!phraseLength) return;
      // Fill the whole path even after the text has advanced one complete phrase.
      const copies = Math.ceil(path.getTotalLength() / phraseLength) + 2;
      textPath.textContent = phrase.repeat(copies);
      animation.setAttribute('to', String(-phraseLength));
      animation.setAttribute('dur', `${phraseLength / 62}s`);
      setMotion();
      reducedMotion.addEventListener('change', setMotion);
    });
    observer.observe(svg);
  });
})();
