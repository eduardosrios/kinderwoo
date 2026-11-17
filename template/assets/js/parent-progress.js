(() => {
  'use strict';
  const accordion = document.querySelector('[data-reference-section="155"] .parent-progress__accordion');
  if (!accordion) return;
  const panels = Array.from(accordion.children);
  const buttons = panels.map(panel => panel.querySelector('.parent-progress__toggle'));
  const openPanel = index => {
    panels.forEach((panel, position) => {
      const open = position === index;
      panel.classList.toggle('col-lg-8', open);
      panel.classList.toggle('col-lg-1', !open);
      panel.querySelector('article').classList.toggle('is-open', open);
      panel.querySelector('article').classList.toggle('parent-progress-main', open);
      buttons[position].setAttribute('aria-expanded', String(open));
      panel.querySelector('.parent-progress__footer').hidden = !open;
    });
  };
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => openPanel(index));
    button.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % buttons.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + buttons.length - 1) % buttons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = buttons.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      buttons[next].focus();
    });
  });
  openPanel(0);
})();
