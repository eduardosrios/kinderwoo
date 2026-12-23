(() => {
  'use strict';

  const section = document.querySelector('main > section[data-reference-section="13"]');
  const link = section?.querySelector('.upcoming-calendar__advance');
  const destination = document.querySelector('main > section[data-reference-section="95c"]');
  if (!link || !destination) return;

  const desktop = window.matchMedia('(min-width: 992px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let scrollFrame = 0;
  let arrowFrame = 0;
  let lastFrame = 0;
  const arrow = { x: 0, y: 0, vx: 0, vy: 0, angle: -90, spin: 0 };
  const target = { x: 0, y: 0 };
  const pointer = { x: 0, y: 0, active: false };
  const limits = { x: Infinity, top: -Infinity };
  const turnDistance = 20;
  const homeTurnDistance = 90;
  const followResponse = 4.5;
  const turnResponse = 12;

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
    // Keep this explicitly requested transition animated in both motion modes.
    const duration = 1000;
    const started = performance.now();
    function advance(now) {
      const progress = Math.min((now - started) / duration, 1);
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

  function paintArrow() {
    link.style.setProperty('--countdown-arrow-x', `${arrow.x}px`);
    link.style.setProperty('--countdown-arrow-y', `${arrow.y}px`);
    link.style.setProperty('--countdown-arrow-angle', `${arrow.angle}deg`);
  }

  // Exact critically damped spring: gradual acceleration, then a soft landing.
  function spring(value, velocity, goal, response, elapsed) {
    const offset = value - goal;
    const step = (velocity + response * offset) * elapsed;
    const decay = Math.exp(-response * elapsed);
    return [goal + (offset + step) * decay, (velocity - response * step) * decay];
  }

  function angleDifference(goal, current) {
    return ((goal - current + 180) % 360 + 360) % 360 - 180;
  }

  function animateArrow(now) {
    arrowFrame = 0;
    const elapsed = Math.min((now - lastFrame) / 1000, 0.064);
    lastFrame = now;
    [arrow.x, arrow.vx] = spring(arrow.x, arrow.vx, target.x, followResponse, elapsed);
    [arrow.y, arrow.vy] = spring(arrow.y, arrow.vy, target.y, followResponse, elapsed);

    // Keep the rotated shape inside the viewport, including on quick reversals.
    const x = Math.max(-limits.x, Math.min(limits.x, arrow.x));
    const y = Math.max(limits.top, Math.min(0, arrow.y));
    if (x !== arrow.x) arrow.vx = 0;
    if (y !== arrow.y) arrow.vy = 0;
    arrow.x = x;
    arrow.y = y;

    const dx = pointer.x - arrow.x;
    const dy = pointer.y - arrow.y;
    const returning = !pointer.active && Math.hypot(arrow.x, arrow.y) > homeTurnDistance;
    const desiredAngle = returning
      ? Math.atan2(-arrow.y, -arrow.x) * 180 / Math.PI - 180
      : pointer.active && Math.hypot(dx, dy) > turnDistance
      ? Math.atan2(dy, dx) * 180 / Math.PI - 180
      : -90;
    const angleGoal = arrow.angle + angleDifference(desiredAngle, arrow.angle);
    [arrow.angle, arrow.spin] = spring(arrow.angle, arrow.spin, angleGoal, turnResponse, elapsed);

    const settled = Math.hypot(target.x - arrow.x, target.y - arrow.y) < 0.1 &&
      Math.hypot(arrow.vx, arrow.vy) < 0.1 &&
      Math.abs(angleDifference(desiredAngle, arrow.angle)) < 0.05 && Math.abs(arrow.spin) < 0.1;
    if (settled) {
      arrow.x = target.x;
      arrow.y = target.y;
      arrow.angle = desiredAngle;
      arrow.vx = arrow.vy = arrow.spin = 0;
    }
    paintArrow();
    if (!settled) arrowFrame = window.requestAnimationFrame(animateArrow);
  }

  function followPointer() {
    if (!desktop.matches) {
      window.cancelAnimationFrame(arrowFrame);
      arrowFrame = 0;
      arrow.x = target.x;
      arrow.y = target.y;
      arrow.vx = arrow.vy = arrow.spin = 0;
      arrow.angle = -90;
      paintArrow();
    } else if (!arrowFrame) {
      lastFrame = performance.now();
      arrowFrame = window.requestAnimationFrame(animateArrow);
    }
  }

  function resetArrow() {
    pointer.active = false;
    target.x = target.y = 0;
    followPointer();
  }

  function syncDesktop() {
    section.classList.toggle('is-advance-enabled', desktop.matches);
    window.cancelAnimationFrame(arrowFrame);
    arrowFrame = 0;
    pointer.active = false;
    target.x = target.y = arrow.x = arrow.y = arrow.vx = arrow.vy = arrow.spin = 0;
    arrow.angle = -90;
    paintArrow();
  }

  section.addEventListener('pointermove', event => {
    if (!desktop.matches || event.pointerType === 'touch' || event.buttons) return;
    if (event.target.closest('.reference-controls, a:not(.upcoming-calendar__advance), button, input, select, textarea, summary, [contenteditable]')) {
      resetArrow();
      return;
    }
    const bounds = section.getBoundingClientRect();
    const radius = Math.hypot(link.offsetWidth, link.offsetHeight) / 2;
    limits.x = Math.max(0, bounds.width / 2 - radius);
    limits.top = Math.min(0, radius - bounds.height);
    pointer.x = event.clientX - bounds.left - bounds.width / 2;
    pointer.y = event.clientY - bounds.top - bounds.height;
    pointer.active = true;
    target.x = Math.max(-limits.x, Math.min(limits.x, pointer.x));
    target.y = Math.max(limits.top, Math.min(0, pointer.y));
    followPointer();
  });

  section.addEventListener('pointerleave', resetArrow);
  section.addEventListener('pointercancel', resetArrow);
  link.addEventListener('focus', resetArrow);
  desktop.addEventListener('change', syncDesktop);
  reducedMotion.addEventListener('change', syncDesktop);
  window.addEventListener('resize', syncDesktop);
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
