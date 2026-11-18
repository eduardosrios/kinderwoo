(() => {
  'use strict';
  document.querySelectorAll(':is([data-reference-section="155"], [data-reference-section="155b"]) .parent-progress__accordion').forEach(accordion => {
  const panels = Array.from(accordion.children);
  const buttons = panels.map(panel => panel.querySelector('.parent-progress__toggle'));
  const desktopHover = window.matchMedia('(min-width: 992px) and (hover: hover)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeIndex = -1;
  let animations = [];
  const openPanel = (index, animate = true) => {
    if (index === activeIndex) return;
    const startWidths = panels.map(panel => panel.getBoundingClientRect().width);
    animations.forEach(animation => animation.cancel());
    animations = [];
    activeIndex = index;
    panels.forEach((panel, position) => {
      const open = position === index;
      panel.classList.toggle('col-lg-7', open);
      panel.classList.toggle('col-lg', !open);
      panel.querySelector('article').classList.toggle('is-open', open);
      panel.querySelector('article').classList.toggle('parent-progress-main', open);
      buttons[position].setAttribute('aria-expanded', String(open));
      panel.querySelector('.parent-progress__footer').hidden = !open;
    });
    if (!animate || !desktopHover.matches) return;
    const endWidths = panels.map(panel => panel.getBoundingClientRect().width);
    // Interpolate measured Bootstrap widths; native column sizing resumes afterward.
    animations = panels.map((panel, position) => panel.animate([
      { width: `${startWidths[position]}px`, flex: '0 0 auto' },
      { width: `${endWidths[position]}px`, flex: '0 0 auto' }
    ], {
      // Keep the requested width interpolation visible, with a shorter reduced-motion transition.
      duration: reducedMotion.matches ? 300 : 600,
      easing: 'cubic-bezier(.22, .61, .36, 1)'
    }));
  };
  buttons.forEach((button, index) => {
    panels[index].addEventListener('pointerenter', () => {
      if (desktopHover.matches) openPanel(index);
    });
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
  openPanel(0, false);
  });
})();
