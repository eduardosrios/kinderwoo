(() => {
  'use strict';
  const section = document.querySelector('[data-reference-section="109"]');
  if (!section) return;
  const track = section.querySelector(':scope > div');
  const buttons = section.querySelectorAll('.core-values__navigation button');
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      if (!track || track.children.length < 2) return;
      if (index === 0) track.prepend(track.lastElementChild);
      else track.append(track.firstElementChild);
    });
  });
})();
