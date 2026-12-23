(function () {
  "use strict";

  const gallery = document.querySelector('[data-reference-section="58"] .party-moments__gallery');
  if (!gallery || !window.matchMedia("(min-width: 992px)").matches) return;

  const viewport = gallery.querySelector(".party-carousel__viewport");
  const track = gallery.querySelector(".party-carousel__track");
  const buttons = Array.from(gallery.querySelectorAll("nav button"));
  const sources = Array.from(track.children).sort(function (a, b) {
    return Number(a.dataset.partyPosition) - Number(b.dataset.partyPosition);
  }).map(function (photo) {
    const img = photo.querySelector("img");
    return { src: img.getAttribute("src"), alt: img.alt, angle: Math.random() * 70 - 35 };
  });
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
    item.node.setAttribute("aria-hidden", Math.abs(item.position) > 2 ? "true" : "false");
  }

  function addItem(position) {
    const photo = sourceAt(center + position);
    const node = document.createElement("figure");
    const mask = document.createElement("div");
    const img = document.createElement("img");
    node.className = "party-carousel__photo";
    mask.className = "party-carousel__mask";
    img.src = photo.src;
    img.alt = photo.alt;
    img.draggable = false;
    mask.append(img);
    node.append(mask);
    const item = { node: node, mask: mask, img: img, position: position, angle: photo.angle + rotation };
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
