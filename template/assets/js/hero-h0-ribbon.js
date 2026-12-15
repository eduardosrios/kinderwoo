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
  const tracks = svg.querySelectorAll('.hero-h0-ribbon__track');
  let inViewport = false;
  let isVisible = false;
  const syncBadgeMotion = enableBadgeMotion();
  svg.pauseAnimations();

  function syncVisibility() {
    const visible = inViewport && !document.hidden;
    if (isVisible === visible) return;
    isVisible = visible;
    if (isVisible) svg.unpauseAnimations();
    else svg.pauseAnimations();
    syncBadgeMotion();
  }

  const visibilityObserver = new IntersectionObserver(([entry]) => {
    inViewport = entry.isIntersecting;
    syncVisibility();
  });
  visibilityObserver.observe(ribbon);
  document.addEventListener('visibilitychange', syncVisibility);

  document.fonts.ready.then(() => {
    const observer = new ResizeObserver(([entry]) => {
      if (!entry.contentRect.width) return;
      observer.disconnect();

      tracks.forEach(track => {
        const textPath = track.querySelector('textPath');
        const path = svg.getElementById(textPath.getAttribute('href').slice(1));
        const animation = track.querySelector('animate');
        const phrase = `${textPath.textContent.trim()} • `;

        textPath.textContent = phrase.repeat(2);
        const phraseLength = textPath.getComputedTextLength() / 2;
        if (!phraseLength) return;
        // Fill the whole path even after the text has advanced one complete phrase.
        const copies = Math.ceil(path.getTotalLength() / phraseLength) + 2;
        textPath.textContent = phrase.repeat(copies);
        animation.setAttribute('to', String(-phraseLength));
        animation.setAttribute('dur', `${phraseLength / 62}s`);
        animation.beginElement();
      });
    });
    observer.observe(svg);
  });

  function enableBadgeMotion() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const states = badges.map(badge => ({ badge, x: 0, y: 0, vx: 0, vy: 0, rebound: null }));
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const roomAlong = (direction, min, max) => direction ? (direction < 0 ? min : max) / direction : Infinity;
    let pointer = null;
    let frame = 0;
    let previousTime = 0;

    function schedule() {
      if (isVisible && !frame) frame = requestAnimationFrame(update);
    }

    function update(time) {
      const dt = previousTime ? Math.min((time - previousTime) / 1000, 0.032) : 1 / 60;
      const reduced = reducedMotion.matches;
      const damping = Math.exp(-(reduced ? 14 : 11) * dt);
      const bounds = ribbon.getBoundingClientRect();
      const anchors = states.map(state => ({
        state,
        x: state.badge.offsetLeft,
        y: state.badge.offsetTop,
        radius: state.badge.offsetWidth / 2
      }));
      frame = 0;
      previousTime = time;
      let moving = false;

      for (const { state, x, y, radius } of anchors) {
        const limit = reduced ? Math.min(72, radius * 0.63) : Math.min(120, radius * 1.03);
        const minX = Math.min(0, radius - x);
        const maxX = Math.max(0, bounds.width - radius - x);
        const minY = Math.min(0, radius - y);
        const maxY = Math.max(0, bounds.height - radius - y);
        let targetX = 0;
        let targetY = 0;

        if (state.rebound) {
          const [x, y] = state.rebound;
          // Resume dodging as soon as the badge reaches the opposite side.
          if (state.x * x + state.y * y >= (x * x + y * y) * 0.9) state.rebound = null;
        }

        if (pointer && !state.rebound && limit) {
          const dx = bounds.left + x + state.x - pointer.x;
          const dy = bounds.top + y + state.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          const directionX = distance ? dx / distance : 1;
          const directionY = distance ? dy / distance : 0;
          const reach = Math.min(limit, roomAlong(directionX, minX, maxX), roomAlong(directionY, minY, maxY));
          const pressure = clamp((radius + limit * 1.32 - distance) / (limit * 1.05), 0, 1);
          const dodge = Math.min(limit * pressure, reach);

          targetX = directionX * dodge;
          targetY = directionY * dodge;
          if (reach > 2 && dodge === reach && state.x * directionX + state.y * directionY >= reach * 0.98) {
            let reboundX = clamp(-state.x * 0.82, minX, maxX);
            let reboundY = clamp(-state.y * 0.82, minY, maxY);
            // Use room along the artwork edge if it blocks most of the return.
            if (Math.hypot(reboundX, reboundY) < reach * 0.35) {
              if (Math.abs(state.y) > Math.abs(state.x)) {
                reboundX = clamp((maxX >= -minX ? 1 : -1) * reach * 0.6, minX, maxX);
              } else {
                reboundY = clamp((maxY >= -minY ? 1 : -1) * reach * 0.6, minY, maxY);
              }
            }
            state.rebound = [reboundX, reboundY];
          }
        }

        if (state.rebound) [targetX, targetY] = state.rebound;

        state.vx = (state.vx + (targetX - state.x) * 240 * dt) * damping;
        state.vy = (state.vy + (targetY - state.y) * 240 * dt) * damping;
        const nextX = clamp(state.x + state.vx * dt, minX, maxX);
        const nextY = clamp(state.y + state.vy * dt, minY, maxY);
        const distance = Math.hypot(nextX, nextY);
        const scale = distance > limit ? limit / distance : 1;
        state.x = nextX * scale;
        state.y = nextY * scale;

        if (Math.hypot(targetX - state.x, targetY - state.y) < 0.2 && Math.hypot(state.vx, state.vy) < 3) {
          Object.assign(state, { x: targetX, y: targetY, vx: 0, vy: 0 });
        } else {
          moving = true;
        }
        state.badge.style.translate = state.x || state.y ? `${state.x}px ${state.y}px` : '';
      }

      if (moving) schedule();
      else previousTime = 0;
    }

    function release() {
      pointer = null;
      states.forEach(state => { state.rebound = null; });
      schedule();
    }

    function trackPointer(event) {
      if (!isVisible || event.pointerType !== 'mouse') return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    }

    ribbon.addEventListener('pointerenter', trackPointer);
    ribbon.addEventListener('pointermove', trackPointer);
    ribbon.addEventListener('pointerleave', release);
    ribbon.addEventListener('pointercancel', release);
    reducedMotion.addEventListener('change', release);
    window.addEventListener('resize', release);

    return () => {
      if (isVisible) {
        if (states.some(state => state.x || state.y)) schedule();
        return;
      }
      release();
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
    };
  }
})();
