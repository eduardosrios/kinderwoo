(() => {
  'use strict';

  const gallery = document.querySelector('#hero-h0-gallery');
  if (!gallery) return;

  const photos = gallery.querySelector('.hero-h0__photos');
  const slides = [...photos.querySelectorAll('.carousel-item')];
  if (slides.length < 3) return;

  const desktop = window.matchMedia('(min-width: 992px)');
  let enteringPreview;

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
      if (desktop.matches && offset !== 0) slide.setAttribute('aria-hidden', 'true');
      else slide.removeAttribute('aria-hidden');
    });
  }

  function activeIndex() {
    return slides.findIndex(slide => slide.classList.contains('active'));
  }

  showNeighbors(activeIndex());
  gallery.classList.add('hero-h0__stage--previews');

  gallery.addEventListener('slide.bs.carousel', event => {
    if (event.target !== gallery || !desktop.matches || event.defaultPrevented) return;

    const direction = slides[event.to] === slideAt(event.from, 1) ? 1 : -1;
    const leavingPreview = slideAt(event.from, -direction);

    // The wrapping photo must enter one edge while its existing frame exits the other.
    enteringPreview = slideAt(event.to, direction).cloneNode(true);
    enteringPreview.classList.remove('carousel-item');
    enteringPreview.setAttribute('aria-hidden', 'true');
    position(enteringPreview, direction * 2);
    photos.append(enteringPreview);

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
