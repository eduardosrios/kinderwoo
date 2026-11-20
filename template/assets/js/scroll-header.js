(() => {
  'use strict';

  const header = document.querySelector('#home .site-header');
  if (!header) return;

  const desktop = window.matchMedia('(min-width: 992px)');
  const home = header.parentElement;
  const slot = home.closest('.section-column');
  const nextSibling = header.nextSibling;
  const originalMinHeight = slot.style.minHeight;
  const hero = header.closest('.hero-section');
  const bar = document.createElement('div');
  const container = document.createElement('div');
  bar.className = 'scroll-header fidelity-section';
  bar.dataset.referenceSection = hero.dataset.referenceSection;
  bar.style.setProperty('--hero-green', getComputedStyle(hero).getPropertyValue('--hero-green'));
  bar.hidden = true;
  container.className = 'container';
  bar.append(container);
  document.body.append(bar);

  let previousY = Math.max(0, window.scrollY);
  let scheduled = false;

  const restoreHeader = () => {
    if (!bar.hidden) {
      home.insertBefore(header, nextSibling);
      slot.style.minHeight = originalMinHeight;
      bar.hidden = true;
    }
  };

  const showHeader = () => {
    if (bar.hidden) {
      // Move the existing navigation so its IDs and event handlers stay unique.
      slot.style.minHeight = `${slot.getBoundingClientRect().height}px`;
      container.append(header);
      bar.hidden = false;
    }
  };

  const updateHeader = () => {
    scheduled = false;
    const currentY = Math.max(0, window.scrollY);
    const delta = currentY - previousY;
    const homeTop = slot.getBoundingClientRect().top + currentY;

    if (!desktop.matches || currentY <= homeTop) {
      restoreHeader();
      previousY = currentY;
      return;
    }
    if (Math.abs(delta) < 4) return;

    if (delta > 0) {
      restoreHeader();
    } else if (!bar.hidden || slot.getBoundingClientRect().bottom <= 0) {
      showHeader();
    }
    previousY = currentY;
  };

  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateHeader);
    }
  }, { passive: true });
  desktop.addEventListener('change', () => {
    restoreHeader();
    previousY = Math.max(0, window.scrollY);
  });
})();
