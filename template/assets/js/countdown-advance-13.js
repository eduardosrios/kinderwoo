(() => {
  'use strict';

  const section = document.querySelector('main > section[data-reference-section="13"]');
  const link = section?.querySelector('.upcoming-calendar__advance');
  const destination = document.querySelector('main > section[data-reference-section="95c"]');
  if (!link || !destination) return;

  const desktop = window.matchMedia('(min-width: 992px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let scrollFrame = 0;

  function cancelScroll() {
    window.cancelAnimationFrame(scrollFrame);
    scrollFrame = 0;
  }

  function scrollToEvents() {
    cancelScroll();
    const start = window.scrollY;
    const target = Math.min(
      start + destination.getBoundingClientRect().top,
      document.documentElement.scrollHeight - window.innerHeight
    );
    if (reducedMotion.matches) {
      window.scrollTo({ top: target, behavior: 'instant' });
      return;
    }
    const started = performance.now();
    function advance(now) {
      const progress = Math.min((now - started) / 650, 1);
      const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
      window.scrollTo({ top: start + (target - start) * eased, behavior: 'instant' });
      scrollFrame = progress < 1 ? window.requestAnimationFrame(advance) : 0;
    }
    scrollFrame = window.requestAnimationFrame(advance);
  }

  window.addEventListener('wheel', cancelScroll, { passive: true });
  window.addEventListener('touchstart', cancelScroll, { passive: true });
  window.addEventListener('keydown', event => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', 'Escape', ' '].includes(event.key)) cancelScroll();
  });

  function resetArrow() {
    link.style.removeProperty('--countdown-arrow-x');
    link.style.removeProperty('--countdown-arrow-y');
  }

  function syncDesktop() {
    section.classList.toggle('is-advance-enabled', desktop.matches);
    resetArrow();
  }

  section.addEventListener('pointermove', event => {
    if (!desktop.matches || event.pointerType === 'touch' || event.buttons) return;
    const bounds = section.getBoundingClientRect();
    const halfWidth = link.offsetWidth / 2;
    const halfHeight = link.offsetHeight / 2;
    const x = Math.min(Math.max(event.clientX - bounds.left, halfWidth), bounds.width - halfWidth);
    const y = Math.min(Math.max(event.clientY - bounds.top, halfHeight), bounds.height);
    link.style.setProperty('--countdown-arrow-x', `${x - bounds.width / 2}px`);
    link.style.setProperty('--countdown-arrow-y', `${y - bounds.height}px`);
  });

  section.addEventListener('pointerleave', resetArrow);
  section.addEventListener('pointercancel', resetArrow);
  link.addEventListener('focus', resetArrow);
  desktop.addEventListener('change', syncDesktop);
  window.addEventListener('resize', resetArrow);
  window.addEventListener('blur', resetArrow);

  section.addEventListener('click', event => {
    if (!desktop.matches || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.target.closest('.reference-controls')) return;
    const interactive = event.target.closest('a, button, input, select, textarea, summary, [contenteditable], [role="button"]');
    if (interactive && interactive !== link) return;
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed && section.contains(selection.anchorNode)) return;

    event.preventDefault();
    event.stopPropagation();
    resetArrow();

    scrollToEvents();
  });

  syncDesktop();
})();
