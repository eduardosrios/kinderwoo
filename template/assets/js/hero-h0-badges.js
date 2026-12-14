(() => {
  'use strict';

  const deck = document.querySelector('[data-h0-badge-reveal]');
  if (!deck) return;

  const center = deck.querySelector('[data-badge-center]');
  const sides = [...deck.querySelectorAll('[data-badge-side]')];
  const count = center.querySelector('.hero-h0__badge-count');
  count.textContent = `+${sides.length}`;
  count.hidden = false;
  center.setAttribute('aria-description', `${sides.length} more badges`);

  function updateOffsets() {
    const bounds = center.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const offsets = sides.map(badge => {
      const box = badge.getBoundingClientRect();
      const translation = new DOMMatrixReadOnly(getComputedStyle(badge).transform).m41;
      // Remove the current translation to measure the badge's expanded center.
      return centerX - (box.left + box.width / 2 - translation);
    });

    sides.forEach((badge, index) => badge.style.setProperty('--h0-badge-offset', `${offsets[index]}px`));
  }

  function setExpanded(expanded) {
    deck.classList.toggle('is-expanded', expanded);
    center.setAttribute('aria-expanded', String(expanded));
    sides.forEach(badge => { badge.inert = !expanded; });
  }

  function moveBadgeArc(event) {
    if (event.pointerType === 'touch') return;

    const arc = event.currentTarget.querySelector('.hero-h0__badge-arc');
    const angle = Number.parseFloat(getComputedStyle(arc).rotate);
    const stop = event.type === 'pointerenter' ? -180 : 0;
    // Use the next matching position counterclockwise, even if the arc is still moving.
    const turns = Math.floor((angle - stop) / 360);
    arc.style.rotate = `${stop + turns * 360}deg`;
  }

  updateOffsets();
  // Apply the initial offsets before enabling the reveal transitions.
  deck.getBoundingClientRect();
  deck.classList.add('is-ready');
  const observer = new ResizeObserver(updateOffsets);
  [deck, center, ...sides].forEach(badge => observer.observe(badge));

  deck.querySelectorAll('.hero-h0__badge').forEach(badge => {
    badge.addEventListener('pointerenter', moveBadgeArc);
    badge.addEventListener('pointerleave', moveBadgeArc);
  });

  center.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') setExpanded(true);
  });

  deck.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'touch' && !deck.querySelector(':focus-visible')) setExpanded(false);
  });

  deck.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible')) setExpanded(true);
  });

  deck.addEventListener('focusout', event => {
    if (!deck.contains(event.relatedTarget) && !deck.matches(':hover')) setExpanded(false);
  });

  deck.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !deck.classList.contains('is-expanded')) return;
    event.preventDefault();
    center.focus();
    setExpanded(false);
  });

  center.addEventListener('click', event => {
    if (event.pointerType !== 'touch' || deck.classList.contains('is-expanded')) return;
    event.preventDefault();
    event.stopPropagation();
    setExpanded(true);
  });

  document.addEventListener('pointerdown', event => {
    if (!deck.contains(event.target)) setExpanded(false);
  });
})();
