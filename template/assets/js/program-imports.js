/* Keep the word strip continuous while it is visible. */
(() => {
  'use strict';
  const section = document.getElementById('section-169z');
  const viewport = section?.querySelector('.organic-wordstrip-169__line');
  if (!viewport) return;
  const group = document.createElement('div');
  group.className = 'organic-wordstrip-169__group';
  group.append(...viewport.childNodes);
  const track = document.createElement('div');
  track.className = 'organic-wordstrip-169__track';
  track.append(group);
  viewport.append(track);

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const startupEvents = ['pointermove', 'pointerover', 'pointerdown', 'scroll', 'wheel', 'touchstart', 'keydown'];
  let interacted = false, visible = false, width = 0, viewportWidth = 0, animation;
  function sync() {
    const running = interacted && visible && !document.hidden;
    viewport.dataset.marqueeRunning = String(running);
    animation?.updatePlaybackRate(reducedMotion.matches ? 0.6 : 1);
    if (running) animation?.play();
    else animation?.pause();
  }
  function measure() {
    const nextWidth = group.getBoundingClientRect().width;
    const nextViewport = viewport.clientWidth;
    if (!nextWidth || !nextViewport || (nextWidth === width && nextViewport === viewportWidth)) return;
    const duration = animation?.effect.getTiming().duration;
    const phase = animation ? (Number(animation.currentTime || 0) % duration) / duration : 0;
    animation?.cancel();
    while (track.children.length > 1) track.lastElementChild.remove();
    const copies = Math.max(2, Math.ceil(nextViewport / nextWidth) + 1);
    for (let i = 1; i < copies; i++) {
      const clone = group.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.inert = true;
      track.append(clone);
    }
    width = nextWidth;
    viewportWidth = nextViewport;
    const nextDuration = width / 42 * 1000;
    animation = track.animate([
      { transform: 'translate3d(0, 0, 0)' },
      { transform: `translate3d(${-width}px, 0, 0)` }
    ], { duration: nextDuration, iterations: Infinity, easing: 'linear' });
    animation.currentTime = phase * nextDuration;
    sync();
  }
  function arm() {
    interacted = true;
    startupEvents.forEach(type => window.removeEventListener(type, arm, true));
    sync();
  }
  startupEvents.forEach(type => window.addEventListener(type, arm, { capture:true, passive:true }));
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    sync();
  }).observe(viewport);
  const resize = new ResizeObserver(measure);
  resize.observe(viewport);
  resize.observe(group);
  measure();
  document.fonts.ready.then(measure);
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', sync);
})();

(() => {
  "use strict";
  const media126Sources = {
    "Playful Learning": "assets/images/hero-child-1.jpg",
    "Sensory Discovery": "assets/images/hero-child-2.jpg",
    "Outdoor Adventures": "assets/images/hero-child-3.jpg",
    "Creative Arts": "assets/images/study-child.webp",
    "Music & Movement": "assets/images/family-testimonial.webp"
  };
  document.querySelectorAll("#section-126cz").forEach(function (section) {
    const video = section.querySelector(".body-section-126__video");
    const initial = video && video.querySelector("img");
    const links = [...section.querySelectorAll(".body-section-126__media a")];
    if (!initial || !links.length) return;
    const selected = links.find(function (link) { return link.classList.contains("is-active"); });
    if (selected) initial.alt = selected.querySelector("span").textContent.trim() + " — Kinderwoo early learning";
    const alternate = initial.cloneNode();
    initial.classList.add("body-section-126__preview", "is-current");
    alternate.classList.add("body-section-126__preview");
    alternate.alt = "";
    alternate.setAttribute("aria-hidden", "true");
    video.insertBefore(alternate, initial.nextSibling);
    let current = initial;
    let request = 0;
    let fading = Promise.resolve();

    async function select(link) {
      const label = link.querySelector("span").textContent.trim();
      const source = media126Sources[label];
      if (!source) return;
      const revision = ++request;
      links.forEach(function (item) {
        item.classList.toggle("is-active", item === link);
        if (item === link) item.setAttribute("aria-current", "true");
        else item.removeAttribute("aria-current");
      });
      if (current.src === new URL(source, document.baseURI).href) return;
      const preload = new Image();
      preload.src = source;
      try { await preload.decode(); } catch (_) { return; }
      await fading;
      if (revision !== request) return;
      const next = current === initial ? alternate : initial;
      next.src = source;
      try { await next.decode(); } catch (_) { return; }
      if (revision !== request) return;
      initial.alt = label + " — Kinderwoo early learning";
      // Resolve the hidden layer's style before starting its fade.
      getComputedStyle(next).opacity;
      requestAnimationFrame(function () {
        if (revision !== request) return;
        current.classList.remove("is-current");
        next.classList.add("is-current");
        current = next;
        fading = Promise.all(next.getAnimations().map(function (animation) {
          return animation.finished.catch(function () {});
        }));
      });
    }
    links.forEach(function (link) {
      if (link.classList.contains("is-active")) link.setAttribute("aria-current", "true");
      link.addEventListener("mouseenter", function () { select(link); });
      link.addEventListener("focus", function () { select(link); });
      link.addEventListener("click", function (event) { event.preventDefault(); select(link); });
    });
  });

})();
(() => {
  'use strict';

  document.querySelectorAll('#section-126cz').forEach(section => {
    const initial = section.querySelector('.body-section-126__iso');
    const links = [...section.querySelectorAll('.body-section-126__media a')];
    if (!initial || !links.length) return;

    let letterAnimation = null;
    let letterPhase = 'idle';
    let requestedLetter = '';
    const updateInitial = async (link, animate = true) => {
      if (!initial) return;
      const letter = link.querySelector('span').textContent.trim().charAt(0).toLocaleUpperCase();
      if (letter === requestedLetter) return;
      requestedLetter = letter;
      if (!animate || !initial.animate) {
        initial.textContent = letter;
        return;
      }
      // Retarget the pending letter without restarting an exit already in progress.
      if (letterPhase === 'exiting') return;
      const style = getComputedStyle(initial);
      const from = { opacity: style.opacity, transform: style.transform };
      // Keep a barely visible entrance running so rapid input cannot hold it at zero.
      if (letterPhase === 'entering' && Number(from.opacity) < .25) {
        initial.textContent = letter;
        return;
      }
      letterAnimation?.cancel();
      letterPhase = 'exiting';
      initial.style.willChange = 'transform, opacity';
      const exit = initial.animate([
        from,
        { opacity: 0, transform: 'translateX(-110px)' }
      ], { duration: Math.max(45, 180 * Number(from.opacity)), easing: 'ease-out', fill: 'both' });
      letterAnimation = exit;
      try {
        await exit.finished;
        initial.textContent = requestedLetter;
        exit.cancel();
        letterPhase = 'entering';
        const entrance = initial.animate([
          { opacity: 0, transform: 'translateX(0)' },
          { opacity: 1, transform: 'translateX(0)' }
        ], { duration: 220, easing: 'ease-out', fill: 'both' });
        letterAnimation = entrance;
        await entrance.finished;
        entrance.cancel();
        letterAnimation = null;
        letterPhase = 'idle';
        initial.style.removeProperty('will-change');
      } catch (_) {
        // A new selection can interrupt entry; its exit owns the next update.
      }
    };
    updateInitial(links.find(link => link.classList.contains('is-active')) || links[0], false);

    links.forEach(link => {
      ['mouseenter', 'focus', 'click'].forEach(event => {
        link.addEventListener(event, () => updateInitial(link));
      });
    });
  });
})();

(() => {
  'use strict';
  document.querySelectorAll('#section-74cz [data-button-href]').forEach(button => {
    button.addEventListener('click', () => { window.location.hash = button.dataset.buttonHref; });
  });
  document.querySelector('#section-126cz [data-classroom-gallery]').addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.currentTarget.click(); }
  });
})();
