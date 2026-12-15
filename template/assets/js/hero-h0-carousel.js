(() => {
  'use strict';

  const gallery = document.querySelector('#hero-h0-gallery');
  if (!gallery) return;

  const track = gallery.querySelector('.hero-h0__slides');
  const slides = [...track.querySelectorAll('.carousel-item')];
  if (!slides.length) return;

  const hasPreviews = slides.length >= 3;
  const desktop = window.matchMedia('(min-width: 992px)');
  const footers = [...track.querySelectorAll('.hero-h0__feature')];
  const footerTextSelector = '.hero-h0__slide-heading h3, .hero-h0__slide-subtitle';
  let enteringPreview;

  function centerFooters() {
    if (!desktop.matches) return;

    const range = document.createRange();
    const positions = footers.map(footer => {
      const frame = footer.getBoundingClientRect();
      const actions = footer.querySelector('.hero-h0__actions');
      const lines = [...footer.querySelectorAll(footerTextSelector)].flatMap(text => {
        range.selectNodeContents(text);
        return [...range.getClientRects()];
      });
      if (!actions || !lines.length) return 0;

      // Text boxes can include empty space before right-aligned lines.
      const left = Math.min(...lines.map(line => line.left));
      const right = actions.getBoundingClientRect().right;
      return (frame.left + frame.right - left - right) / 2;
    });

    footers.forEach((footer, index) => {
      footer.style.setProperty('--h0-footer-offset', `${positions[index]}px`);
    });
  }

  function slideAt(index, offset) {
    return slides[(index + offset + slides.length) % slides.length];
  }

  function position(slide, offset) {
    slide.style.setProperty('--h0-slide-offset', offset);
    slide.style.setProperty('--h0-slide-height', offset === 0 ? '100%' : '70%');
  }

  function showNeighbors(index) {
    gallery.classList.remove('is-sliding');
    enteringPreview?.remove();
    enteringPreview = null;

    const previous = slideAt(index, -1);
    const next = slideAt(index, 1);
    slides.forEach((slide, slideIndex) => {
      const offset = slideIndex === index ? 0 : slide === previous ? -1 : slide === next ? 1 : 2;
      position(slide, offset);
      if (offset !== 0 && slide.contains(document.activeElement)) {
        gallery.querySelector('[data-bs-slide="next"]').focus({ preventScroll: true });
      }
      slide.inert = offset !== 0;
      if (slide.inert) slide.setAttribute('aria-hidden', 'true');
      else slide.removeAttribute('aria-hidden');
    });
  }

  function activeIndex() {
    return slides.findIndex(slide => slide.classList.contains('active'));
  }

  function animateDivider(bolt) {
    const path = bolt.parentElement.querySelector(':scope > svg > path');
    if (!path) return;

    const original = path.getAttribute('d');
    const totalLength = path.getTotalLength();
    const start = path.getPointAtLength(0);
    const end = path.getPointAtLength(totalLength);
    const step = (end.y - start.y) / 24;
    const radians = 2 * Math.PI;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Sample the resting curve at equal heights so both shapes share fixed endpoints.
    const points = Array.from({ length: 25 }, (_, index) => {
      const y = start.y + step * index;
      let low = 0;
      let high = totalLength;
      for (let search = 0; search < 16; search++) {
        const middle = (low + high) / 2;
        if (path.getPointAtLength(middle).y < y) low = middle;
        else high = middle;
      }
      const distanceToEnd = Math.min(y - start.y, end.y - y);
      const taper = Math.sin(Math.min(1, distanceToEnd / 24) * Math.PI / 2) ** 2;
      return { y, restX: path.getPointAtLength((low + high) / 2).x, amplitude: 10 * taper };
    });

    let hovered = false;
    let frame;
    let lastTime;
    let phase = Math.PI / 2;
    let blend = 0;

    function draw(time) {
      const elapsed = Math.min(50, time - (lastTime ?? time));
      lastTime = time;
      const period = reducedMotion.matches ? 2100 : 1050;
      phase = (phase + radians * elapsed / period) % radians;
      blend = Math.max(0, Math.min(1, blend + (hovered ? elapsed / 240 : -elapsed / 300)));

      if (!hovered && blend === 0) {
        path.setAttribute('d', original);
        frame = lastTime = undefined;
        return;
      }

      const eased = blend * blend * (3 - 2 * blend);
      const x = points.map(point => {
        const angle = (point.y - start.y - 35) * radians / 80 + phase;
        const waveX = start.x + point.amplitude * Math.sin(angle);
        return point.restX + (waveX - point.restX) * eased;
      });
      x[0] = start.x;
      x[x.length - 1] = end.x;

      // Symmetric cubic tangents keep the joins smooth and the caps vertical.
      const slopes = x.map((_, index) => index > 0 && index < x.length - 1 ? (x[index + 1] - x[index - 1]) / 6 : 0);
      let curve = `M${start.x} ${start.y}`;
      for (let index = 1; index < points.length; index++) {
        const y = points[index].y;
        curve += ` C${x[index - 1] + slopes[index - 1]} ${y - 2 * step / 3} ${x[index] - slopes[index]} ${y - step / 3} ${x[index]} ${y}`;
      }
      path.setAttribute('d', curve);
      frame = requestAnimationFrame(draw);
    }

    bolt.addEventListener('pointerenter', event => {
      if (!desktop.matches || event.pointerType === 'touch') return;
      hovered = true;
      frame ??= requestAnimationFrame(draw);
    });
    bolt.addEventListener('pointerleave', () => { hovered = false; });
    gallery.addEventListener('slide.bs.carousel', () => { hovered = false; });
  }

  showNeighbors(activeIndex());
  gallery.classList.toggle('hero-h0__stage--previews', hasPreviews);
  track.querySelectorAll('.hero-h0__action-shorts').forEach(animateDivider);

  const footerObserver = new ResizeObserver(centerFooters);
  footerObserver.observe(gallery);
  for (const footer of footers) {
    footerObserver.observe(footer);
    footer.querySelectorAll(`${footerTextSelector}, .hero-h0__actions`).forEach(part => footerObserver.observe(part));
  }
  document.fonts.ready.then(centerFooters);

  gallery.addEventListener('slide.bs.carousel', event => {
    if (event.target !== gallery || !hasPreviews || !desktop.matches || event.defaultPrevented) return;

    const direction = slides[event.to] === slideAt(event.from, 1) ? 1 : -1;
    const leavingPreview = slideAt(event.from, -direction);

    // The wrapping slide must enter one edge while its existing frame exits the other.
    enteringPreview = slideAt(event.to, direction).cloneNode(true);
    enteringPreview.classList.remove('carousel-item');
    enteringPreview.inert = true;
    enteringPreview.setAttribute('aria-hidden', 'true');
    position(enteringPreview, direction * 2);
    track.append(enteringPreview);

    gallery.classList.add('is-sliding');
    // Resolve the starting positions and transition styles before moving the slides.
    enteringPreview.getBoundingClientRect();
    position(leavingPreview, -direction * 2);
    position(slides[event.from], -direction);
    position(slides[event.to], 0);
    position(enteringPreview, direction);
  });

  gallery.addEventListener('slid.bs.carousel', event => {
    if (event.target === gallery) showNeighbors(event.to);
  });

  desktop.addEventListener('change', () => {
    if (!gallery.classList.contains('is-sliding')) showNeighbors(activeIndex());
  });
})();
