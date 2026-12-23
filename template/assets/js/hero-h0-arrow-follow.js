'use strict';

window.KinderwooFollowArrows = (gallery, selector = '.hero-h0__arrows button', options = {}) => {
  const buttons = [...(gallery?.querySelectorAll(selector) || [])];
  if (buttons.length !== 2) return;

  const desktop = window.matchMedia('(min-width: 992px)');
  // Match section 13's critically damped position and rotation responses.
  const followResponse = 4.5;
  const turnResponse = 12;
  const turnDistance = 20;
  const homeTurnDistance = 90;
  const pointer = { x: 0, y: 0, active: false };
  const arrows = buttons.map(button => ({
    button, x: 0, y: 0, vx: 0, vy: 0, angle: 0, spin: 0,
    homeX: 0, homeY: 0, targetX: 0, targetY: 0,
    facing: (button.dataset.arrowDirection || button.dataset.bsSlide) === 'prev' ? 180 : 0
  }));
  let frame = 0;
  let lastFrame = 0;
  let paused = false;
  const events = new AbortController();
  const listen = (target, type, listener, settings = {}) =>
    target?.addEventListener(type, listener, { ...settings, signal: events.signal });
  const ignored = target => target.closest(options.ignore || 'a, .reference-controls');

  function spring(value, velocity, goal, response, elapsed) {
    const offset = value - goal;
    const step = (velocity + response * offset) * elapsed;
    const decay = Math.exp(-response * elapsed);
    return [goal + (offset + step) * decay, (velocity - response * step) * decay];
  }

  function angleDifference(goal, current) {
    return ((goal - current + 180) % 360 + 360) % 360 - 180;
  }

  function paint(arrow) {
    arrow.button.style.setProperty('--h0-follow-x', `${arrow.x}px`);
    arrow.button.style.setProperty('--h0-follow-y', `${arrow.y}px`);
    arrow.button.style.setProperty('--h0-follow-angle', `${arrow.angle}deg`);
  }

  function animate(now) {
    frame = 0;
    const elapsed = Math.min((now - lastFrame) / 1000, 0.064);
    lastFrame = now;
    let settled = true;

    for (const arrow of arrows) {
      [arrow.x, arrow.vx] = spring(arrow.x, arrow.vx, arrow.targetX, followResponse, elapsed);
      [arrow.y, arrow.vy] = spring(arrow.y, arrow.vy, arrow.targetY, followResponse, elapsed);

      // Each destination sits beside the cursor, keeping both controls separate.
      const distance = Math.hypot(arrow.targetX - arrow.x, arrow.targetY - arrow.y);
      const returning = !pointer.active && Math.hypot(arrow.x, arrow.y) > homeTurnDistance;
      const desiredAngle = returning
        ? Math.atan2(-arrow.y, -arrow.x) * 180 / Math.PI - arrow.facing
        : pointer.active && !paused && distance > turnDistance
        ? Math.atan2(pointer.y - arrow.homeY - arrow.y, pointer.x - arrow.homeX - arrow.x) * 180 / Math.PI - arrow.facing
        : 0;
      const angleGoal = arrow.angle + angleDifference(desiredAngle, arrow.angle);
      [arrow.angle, arrow.spin] = spring(arrow.angle, arrow.spin, angleGoal, turnResponse, elapsed);

      const resting = distance < 0.1 && Math.hypot(arrow.vx, arrow.vy) < 0.1 &&
        Math.abs(angleDifference(desiredAngle, arrow.angle)) < 0.05 && Math.abs(arrow.spin) < 0.1;
      if (resting) {
        arrow.x = arrow.targetX;
        arrow.y = arrow.targetY;
        arrow.angle = desiredAngle;
        arrow.vx = arrow.vy = arrow.spin = 0;
      } else settled = false;
      paint(arrow);
    }

    if (!settled) frame = window.requestAnimationFrame(animate);
    else if (!pointer.active) gallery.classList.remove('is-arrow-following');
  }

  function start() {
    if (!desktop.matches || frame) return;
    gallery.classList.add('is-arrow-following');
    lastFrame = performance.now();
    frame = window.requestAnimationFrame(animate);
  }

  function reset() {
    if (!pointer.active && !frame) return;
    pointer.active = false;
    paused = false;
    for (const arrow of arrows) arrow.targetX = arrow.targetY = 0;
    start();
  }

  function sync() {
    window.cancelAnimationFrame(frame);
    frame = 0;
    pointer.active = paused = false;
    gallery.classList.toggle('is-arrow-follow-ready', desktop.matches);
    gallery.classList.remove('is-arrow-following');
    for (const arrow of arrows) {
      arrow.x = arrow.y = arrow.vx = arrow.vy = arrow.angle = arrow.spin = 0;
      arrow.targetX = arrow.targetY = 0;
      paint(arrow);
    }
    const bounds = gallery.getBoundingClientRect();
    for (const arrow of arrows) {
      const rect = arrow.button.getBoundingClientRect();
      arrow.homeX = rect.left + rect.width / 2 - bounds.left;
      arrow.homeY = rect.top + rect.height / 2 - bounds.top;
    }
  }

  function pauseForButton(event) {
    if (!pointer.active || paused || !buttons.some(button => button.contains(event.target))) return;
    paused = true;
    // Freeze the hit targets under the pointer so either button remains clickable.
    for (const arrow of arrows) {
      arrow.targetX = arrow.x;
      arrow.targetY = arrow.y;
      arrow.vx = arrow.vy = 0;
    }
    start();
  }

  listen(gallery, 'pointerover', event => {
    pauseForButton(event);
    if (ignored(event.target)) reset();
  });
  listen(gallery, 'pointermove', event => {
    if (!desktop.matches || event.pointerType === 'touch' || event.buttons) return;
    if (buttons.some(button => button.contains(event.target))) {
      pauseForButton(event);
      return;
    }
    // Leave slide links, play controls, and permanent navigation controls usable.
    if (ignored(event.target) || event.target.closest('a, button, input, select, textarea, .reference-controls')) {
      reset();
      return;
    }

    const bounds = gallery.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    pointer.active = true;
    paused = false;
    const width = Math.max(...buttons.map(button => button.offsetWidth));
    const radius = Math.max(...buttons.map(button => Math.hypot(button.offsetWidth, button.offsetHeight) / 2));
    const gap = parseFloat(getComputedStyle(gallery).getPropertyValue('--h0-arrow-follow-gap')) || 24;
    const separation = width + gap;
    const inset = radius + separation / 2;
    const x = Math.max(inset, Math.min(bounds.width - inset, pointer.x));
    const y = Math.max(radius, Math.min(bounds.height - radius, pointer.y));
    arrows.forEach((arrow, index) => {
      arrow.targetX = x + (index === 0 ? -1 : 1) * separation / 2 - arrow.homeX;
      arrow.targetY = y - arrow.homeY;
    });
    start();
  });

  listen(gallery, 'pointerleave', reset);
  listen(gallery, 'pointercancel', reset);
  listen(gallery, 'arrow-follow-reset', reset);
  listen(gallery, 'focusin', event => {
    if (event.target.matches(':focus-visible')) reset();
  });
  listen(document.querySelector('[data-h0-badge-reveal]'), 'pointerenter', reset);
  listen(window, 'blur', reset);
  listen(window, 'scroll', () => {
    if (!paused) reset();
  }, { passive: true });
  listen(window, 'resize', sync);
  listen(desktop, 'change', sync);
  const observer = new ResizeObserver(sync);
  observer.observe(gallery);
  sync();

  return () => {
    events.abort();
    observer.disconnect();
    window.cancelAnimationFrame(frame);
    gallery.classList.remove('is-arrow-follow-ready', 'is-arrow-following');
    for (const button of buttons) {
      for (const property of ['--h0-follow-x', '--h0-follow-y', '--h0-follow-angle']) button.style.removeProperty(property);
    }
  };
};

window.KinderwooFollowArrows(document.querySelector('#hero-h0-gallery'));
