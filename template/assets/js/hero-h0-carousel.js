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
  const footerPartsSelector = '.hero-h0__slide-subtitle, .hero-h0__slide-heading, .hero-h0__actions, .hero-h0__slide-divider';
  let footerAnimations = [];
  let enteringPreview;

  function footerShift(part) {
    return parseFloat(getComputedStyle(part).translate) || 0;
  }

  function cancelFooterMotion() {
    footerAnimations.forEach(animation => animation.cancel());
    footerAnimations = [];
  }

  function revealFooter(index) {
    cancelFooterMotion();
    centerFooters();
    gallery.classList.remove('is-footer-pending');
    if (!desktop.matches) return;

    footerAnimations = [...slides[index].querySelectorAll(footerPartsSelector)].map(part => {
      const isCenter = part.classList.contains('hero-h0__slide-divider');
      const from = part.classList.contains('hero-h0__actions') ? '80px 0'
        : isCenter ? '0 80px' : '-80px 0';
      return part.animate([
        { opacity: 0, translate: from },
        { opacity: 1, translate: '0 0' }
      ], {
        duration: 1100,
        delay: isCenter ? 300 : 220,
        easing: 'cubic-bezier(.45, 0, .2, 1)',
        fill: 'backwards'
      });
    });
  }

  function centerFooters() {
    if (!desktop.matches) return;

    const range = document.createRange();
    const positions = footers.map(footer => {
      const frame = footer.getBoundingClientRect();
      const actions = footer.querySelector('.hero-h0__actions');
      const lines = [...footer.querySelectorAll(footerTextSelector)].flatMap(text => {
        range.selectNodeContents(text);
        const shift = footerShift(text.closest('.hero-h0__slide-heading, .hero-h0__slide-subtitle'));
        return [...range.getClientRects()].map(line => ({ left: line.left - shift }));
      });
      if (!actions || !lines.length) return 0;

      // Text boxes can include empty space before right-aligned lines.
      const left = Math.min(...lines.map(line => line.left));
      const right = actions.getBoundingClientRect().right - footerShift(actions);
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

  gallery.classList.toggle('has-footer-motion', desktop.matches);
  gallery.classList.toggle('is-footer-pending', desktop.matches);
  showNeighbors(activeIndex());
  gallery.classList.toggle('hero-h0__stage--previews', hasPreviews);

  const footerObserver = new ResizeObserver(centerFooters);
  footerObserver.observe(gallery);
  for (const footer of footers) {
    footerObserver.observe(footer);
    footer.querySelectorAll(`${footerTextSelector}, .hero-h0__actions`).forEach(part => footerObserver.observe(part));
  }
  document.fonts.ready.then(() => {
    if (!gallery.classList.contains('is-sliding')) revealFooter(activeIndex());
  });

  gallery.addEventListener('slide.bs.carousel', event => {
    if (event.target !== gallery || event.defaultPrevented) return;
    if (desktop.matches) {
      gallery.classList.add('is-footer-pending');
      cancelFooterMotion();
    }
    if (!hasPreviews || !desktop.matches) return;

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
    if (event.target !== gallery) return;
    showNeighbors(event.to);
    revealFooter(event.to);
  });

  desktop.addEventListener('change', () => {
    gallery.classList.toggle('has-footer-motion', desktop.matches);
    if (!gallery.classList.contains('is-sliding')) {
      showNeighbors(activeIndex());
      revealFooter(activeIndex());
    }
  });
})();
