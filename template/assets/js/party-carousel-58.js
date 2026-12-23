(function () {
  "use strict";

  const gallery = document.querySelector('[data-reference-section="58"] .party-moments__gallery');
  if (!gallery || !window.matchMedia("(min-width: 992px)").matches) return;

  const viewport = gallery.querySelector(".party-carousel__viewport");
  const track = gallery.querySelector(".party-carousel__track");
  const buttons = Array.from(gallery.querySelectorAll("nav button"));
  const section = gallery.closest('section');
  gallery.querySelector('nav').classList.add('party-carousel__arrows');
  buttons.forEach(function (button, index) {
    const direction = index === 0 ? 'prev' : 'next';
    const original = document.querySelector('#hero-h0-gallery .hero-h0__arrows [data-bs-slide="' + direction + '"]');
    if (original) button.replaceChildren(...Array.from(original.children).map(function (child) { return child.cloneNode(true); }));
    button.dataset.arrowDirection = direction;
  });
  const captions = {
    'assets/images/hero-child-1.jpg': {
      title: 'Stories to Discover',
      description: 'Every page opens a new adventure, sparking curiosity and a love of learning.'
    },
    'assets/images/hero-child-2.jpg': {
      title: 'Creative Little Hands',
      description: 'A splash of color, a happy smile, and the freedom to explore through play.'
    },
    'assets/images/hero-child-3.jpg': {
      title: 'Joy in Every Moment',
      description: 'Small discoveries and shared smiles make every day at Kinderwoo special.'
    },
    'assets/images/events-balloons.webp': {
      title: 'A World of Color',
      description: 'Bright colors and playful details bring a little extra wonder to our celebrations.'
    }
  };
  const sources = Array.from(track.children).sort(function (a, b) {
    return Number(a.dataset.partyPosition) - Number(b.dataset.partyPosition);
  }).map(function (photo) {
    const img = photo.querySelector("img");
    return { src: img.getAttribute("src"), href: photo.dataset.partyHref || img.getAttribute("src"),
      type: photo.dataset.partyType || 'image', alt: img.alt,
      caption: captions[img.getAttribute('src')], angle: Math.random() * 70 - 35 };
  });
  const lightbox = typeof window.GLightbox === 'function' ? window.GLightbox({
    elements: sources.map(function (photo) { return { href: photo.href, type: photo.type, alt: photo.alt }; }),
    skin: 'clean glightbox-kinderwoo', loop: true, autoplayVideos: false, openEffect: 'fade', closeEffect: 'fade'
  }) : null;
  let opener = null;
  let previouslyInert = false;
  let stopModalArrows = null;
  if (lightbox) {
    lightbox.on('slide_after_load', function (slide) {
      const photo = sources[slide.index];
      const media = slide.slideNode.querySelector('.gslide-image');
      if (!media || !photo.caption || media.querySelector('.party-photo-caption')) return;
      const caption = document.createElement('div');
      const title = document.createElement('h3');
      const description = document.createElement('p');
      caption.className = 'party-photo-caption';
      title.className = 'party-photo-caption__title';
      description.className = 'party-photo-caption__description';
      title.id = 'party-photo-title-' + slide.index;
      description.id = 'party-photo-description-' + slide.index;
      title.textContent = photo.caption.title;
      description.textContent = photo.caption.description;
      caption.append(title, description);
      media.append(caption);
      media.querySelector('img').setAttribute('aria-describedby', title.id + ' ' + description.id);
    });
    lightbox.on('open', function () {
      section.dispatchEvent(new Event('arrow-follow-reset'));
      const modal = document.querySelector('.glightbox-container');
      modal.setAttribute('aria-label', 'Kinderwoo photo gallery');
      modal.setAttribute('aria-modal', 'true');
      modal.querySelectorAll('.gprev, .gnext').forEach(function (button) {
        const direction = button.classList.contains('gprev') ? 'prev' : 'next';
        const original = document.querySelector('#hero-h0-gallery .hero-h0__arrows [data-bs-slide="' + direction + '"]');
        if (original) button.replaceChildren(...Array.from(original.children).map(function (child) { return child.cloneNode(true); }));
        button.dataset.arrowDirection = direction;
      });
      stopModalArrows = window.KinderwooFollowArrows?.(modal, '.gprev, .gnext', {
        ignore: '.gslide-media, .gslide-description, .gclose'
      });
      const main = section.closest('main');
      previouslyInert = main.inert;
      main.inert = true;
      modal.addEventListener('keydown', function (event) {
        if (event.key !== 'Tab') return;
        const focusable = Array.from(modal.querySelectorAll('button, a[href], input, select, textarea, [tabindex="0"]'))
          .filter(function (node) { return !node.disabled && node.getClientRects().length && !node.closest('[aria-hidden="true"]'); });
        if (!focusable.length) return;
        event.preventDefault();
        event.stopPropagation();
        const index = focusable.indexOf(document.activeElement);
        focusable[(index + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length].focus();
      }, true);
      modal.querySelector('.gclose').focus({ preventScroll: true });
    });
    lightbox.on('close', function () {
      stopModalArrows?.();
      stopModalArrows = null;
      section.closest('main').inert = previouslyInert;
      const target = opener && opener.isConnected ? opener : buttons[0];
      target.focus({ preventScroll: true });
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    window.KinderwooFollowArrows?.(section, '.party-carousel__arrows button');
  }, { once: true });
  const status = gallery.querySelector('[role="status"]');
  let center = 2;
  let rotation = 0;
  let moving = false;
  let pending = 0;
  // Keep a ready photo beyond each cropped edge so it enters with the animation.
  const bufferLimit = 4;
  const items = [];

  function sourceAt(index) {
    return sources[(index % sources.length + sources.length) % sources.length];
  }

  function layout() {
    const size = Math.min(312, viewport.clientWidth * .166);
    const gap = parseFloat(getComputedStyle(gallery).getPropertyValue("--party-photo-gap")) || 0;
    const gutter = parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.5;
    const step = size + gap;
    return { size: size, step: step, arcScale: Math.min(320, viewport.clientWidth * .221) + gutter };
  }

  function pointAt(position, geometry) {
    // Measure spacing along the original parabola, including the cropped badges.
    const distance = Math.abs(position) * geometry.step;
    const slope = 68 / (geometry.arcScale * geometry.arcScale);
    let low = 0;
    let high = distance;
    for (let iteration = 0; iteration < 24; iteration += 1) {
      const x = (low + high) / 2;
      const tangent = slope * x;
      const length = (x * Math.sqrt(1 + tangent * tangent) + Math.asinh(tangent) / slope) / 2;
      if (length < distance) low = x;
      else high = x;
    }
    const x = (low + high) / 2 * Math.sign(position);
    return { x: x, y: 68 + 34 * Math.pow(x / geometry.arcScale, 2) };
  }

  function updateViewport() {
    gallery.style.setProperty("--party-arc-drop", (pointAt(3, layout()).y - 68) + "px");
  }

  function transformAt(position) {
    const geometry = layout();
    const point = pointAt(position, geometry);
    return "translate(" + (point.x - geometry.size / 2) + "px, " + point.y + "px)";
  }

  function updateItem(item) {
    item.node.style.transform = transformAt(item.position);
    item.mask.style.transform = "rotate(" + item.angle + "deg)";
    item.img.style.transform = "rotate(" + (-item.angle) + "deg)";
    item.node.dataset.partyPosition = item.position;
    const geometry = layout();
    const point = pointAt(item.position, geometry);
    const visible = Math.abs(point.x) - geometry.size / 2 < viewport.clientWidth / 2;
    item.node.setAttribute("aria-hidden", visible ? "false" : "true");
    item.link.tabIndex = Math.abs(item.position) <= 2 ? 0 : -1;
  }

  function addItem(position) {
    const photo = sourceAt(center + position);
    const node = document.createElement("figure");
    const link = document.createElement("a");
    const mask = document.createElement("div");
    const img = document.createElement("img");
    node.className = "party-carousel__photo";
    link.className = 'party-carousel__link';
    link.href = photo.href;
    link.setAttribute('aria-label', 'Open photo: ' + photo.alt);
    if (lightbox) link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', function (event) {
      if (!lightbox || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      lightbox.openAt(sources.indexOf(photo));
    });
    mask.className = "party-carousel__mask";
    img.src = photo.src;
    img.alt = photo.alt;
    img.draggable = false;
    mask.append(img);
    link.append(mask);
    node.append(link);
    const item = { node: node, link: link, mask: mask, img: img, position: position, angle: photo.angle + rotation };
    updateItem(item);
    track.append(node);
    items.push(item);
  }

  updateViewport();
  track.replaceChildren();
  for (let position = -bufferLimit; position <= bufferLimit; position += 1) addItem(position);

  async function move(direction) {
    if (moving) {
      pending = direction;
      return;
    }
    moving = true;
    await Promise.all(items.map(function (item) {
      return item.img.decode().catch(function () {});
    }));
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 250 : 720;
    const turn = -direction * 90;
    const animations = items.flatMap(function (item) {
      const frames = Array.from({ length: 25 }, function (_, index) {
        return { transform: transformAt(item.position - direction * index / 24) };
      });
      const timing = {
        duration: duration,
        easing: "cubic-bezier(.22,.61,.36,1)",
        fill: "forwards"
      };
      const spinTiming = { duration: 500, easing: "cubic-bezier(.22,.61,.36,1)", fill: "forwards" };
      return [item.node.animate(frames, timing), item.mask.animate([
        { transform: "rotate(" + item.angle + "deg)" },
        { transform: "rotate(" + (item.angle + turn) + "deg)" }
      ], spinTiming), item.img.animate([
        { transform: "rotate(" + (-item.angle) + "deg)" },
        { transform: "rotate(" + (-item.angle - turn) + "deg)" }
      ], spinTiming)];
    });
    await Promise.all(animations.map(function (animation) { return animation.finished; }));
    center = (center + direction + sources.length) % sources.length;
    rotation += turn;
    items.forEach(function (item) {
      item.position -= direction;
      item.angle += turn;
      updateItem(item);
    });
    animations.forEach(function (animation) { animation.cancel(); });
    const removed = items.findIndex(function (item) { return Math.abs(item.position) > bufferLimit; });
    items[removed].node.remove();
    items.splice(removed, 1);
    addItem(direction > 0 ? bufferLimit : -bufferLimit);
    status.textContent = "Photo " + (center + 1) + " of " + sources.length;
    moving = false;
    if (pending) {
      const next = pending;
      pending = 0;
      move(next);
    }
  }

  buttons.forEach(function (button, index) {
    button.addEventListener("click", function () { move(index === 0 ? -1 : 1); });
  });
  new ResizeObserver(function () {
    if (!moving) {
      updateViewport();
      items.forEach(updateItem);
    }
  }).observe(viewport);
})();
