(() => {
  'use strict';

  const gallery = document.querySelector('#hero-h0-gallery');
  if (!gallery) return;

  const track = gallery.querySelector('.hero-h0__slides');
  const slides = [...track.querySelectorAll('.carousel-item')];
  if (!slides.length) return;

  const hasPreviews = slides.length >= 3;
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

  showNeighbors(activeIndex());
  gallery.classList.toggle('hero-h0__stage--previews', hasPreviews);
  setUpCaptions();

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

  function setUpCaptions() {
    const captions = slides.map(slide => slide.querySelector('.hero-h0__caption')).filter(Boolean);
    if (!captions.length) return;

    const curve = svgElement('path', { id: 'hero-h0-caption-curve' });
    const definitions = svgElement('defs');
    definitions.append(curve);
    const paths = svgElement('svg', { width: 0, height: 0, 'aria-hidden': 'true', focusable: 'false' });
    paths.style.position = 'absolute';
    paths.append(definitions);
    // Keep the shared path outside the slides so their transition clones can reference it.
    gallery.append(paths);

    const labels = captions.map(caption => ({
      caption,
      copy: caption.querySelectorAll('.hero-h0__slide-subtitle, h3'),
      wave: svgElement('svg', { class: 'hero-h0__caption-wave', 'aria-hidden': 'true', focusable: 'false' })
    }));
    let lastWidth = 0;

    function render() {
      if (!desktop.matches) {
        labels.forEach(({ copy, wave }) => {
          wave.remove();
          copy.forEach(element => element.classList.remove('visually-hidden'));
        });
        lastWidth = 0;
        return;
      }

      const width = captions[0].clientWidth;
      if (!width || width === lastWidth) return;
      lastWidth = width;
      const rise = width * 0.11;
      curve.setAttribute('d', `M 6 ${rise}
        C ${width * .11} ${rise} ${width * .15} ${rise * .52} ${width * .24} ${rise * .49}
        S ${width * .36} ${rise * .75} ${width * .43} ${rise * .7}
        S ${width * .57} ${rise * .22} ${width * .66} ${rise * .19}
        S ${width * .78} ${rise * .46} ${width * .85} ${rise * .38}
        S ${width * .96} ${rise * .04} ${width - 6} 0`);
      // Leave room for rotated glyphs at the ends of the curve.
      const available = curve.getTotalLength() - 24;

      let height = 0;
      labels.forEach(({ caption, copy, wave }) => {
        wave.replaceChildren();
        caption.append(wave);
        let baseline = 4;
        let descenderRoom = 0;
        copy.forEach(source => {
          const style = getComputedStyle(source);
          const size = parseFloat(style.fontSize);
          const measure = svgElement('text', { visibility: 'hidden' });
          for (const property of ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'textTransform']) {
            measure.style[property] = style[property];
          }
          wave.append(measure);
          const lines = wrapCaption(source.textContent, measure, available);
          measure.remove();

          if (source.tagName === 'H3') baseline += 12;
          baseline += size;
          const lineHeight = parseFloat(style.lineHeight);
          lines.forEach((line, index) => {
            if (index) baseline += lineHeight;
            const text = measure.cloneNode(false);
            text.removeAttribute('visibility');
            text.setAttribute('text-anchor', 'end');
            text.setAttribute('transform', `translate(0 ${baseline})`);
            const textPath = svgElement('textPath', { href: '#hero-h0-caption-curve', startOffset: '100%' });
            textPath.textContent = line;
            text.append(textPath);
            wave.append(text);
          });
          descenderRoom = size * .3;
          source.classList.add('visually-hidden');
        });
        height = Math.max(height, Math.ceil(baseline + rise + descenderRoom));
      });
      labels.forEach(({ wave }) => {
        wave.setAttribute('viewBox', `0 0 ${width} ${height}`);
        wave.setAttribute('width', width);
        wave.setAttribute('height', height);
      });
    }

    document.fonts.ready.then(() => {
      render();
      new ResizeObserver(render).observe(captions[0]);
      desktop.addEventListener('change', render);
      window.addEventListener('resize', render);
    });
  }

  function wrapCaption(copy, measure, available) {
    const lines = [];
    let line = '';
    for (const word of copy.trim().split(/\s+/)) {
      measure.textContent = line ? `${line} ${word}` : word;
      if (line && measure.getComputedTextLength() > available) {
        lines.push(line);
        line = word;
      } else {
        line = measure.textContent;
      }
    }
    lines.push(line);
    return lines;
  }

  function svgElement(name, attributes = {}) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [attribute, value] of Object.entries(attributes)) element.setAttribute(attribute, value);
    return element;
  }
})();
