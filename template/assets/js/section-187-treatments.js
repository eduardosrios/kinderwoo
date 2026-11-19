(() => {
  const nav = document.querySelector('#transformation-editorial-187 .transformation-editorial-187__treatments');
  const portraitMaskRotor = document.querySelector('#transformation-editorial-187-mask-rotor');
  const links = [...(nav?.querySelectorAll('a') || [])];
  const images = [...(document.querySelectorAll('#transformation-editorial-187 .transformation-editorial-187__hero-image img'))];
  if (!links.length || images.length !== links.length || !portraitMaskRotor) return;

  const step = parseFloat(getComputedStyle(nav).getPropertyValue('--step')) || 37;
  const widthAnimations = new WeakMap();
  const badgeTurns = new WeakMap();
  let renderedPortraitTurn = 0;
  let portraitBurstStart = 0;
  let portraitBurstCount = 0;
  let portraitAnimationFrom = 0;
  let portraitAnimationTo = 0;
  let portraitAnimationStart = 0;
  let portraitFrame = 0;
  let lastPointerPosition = '';
  function renderPortraitMask(now) {
    const progress = Math.max(0, Math.min((now - portraitAnimationStart) / 700, 1));
    const eased = (1 - Math.cos(Math.PI * progress)) / 2;
    renderedPortraitTurn = portraitAnimationFrom + (portraitAnimationTo - portraitAnimationFrom) * eased;
    portraitMaskRotor.setAttribute('transform', `rotate(${renderedPortraitTurn} .5 .5)`);
    return progress;
  }
  function portraitStep(now) {
    if (renderPortraitMask(now) < 1) portraitFrame = requestAnimationFrame(portraitStep);
    else portraitFrame = 0;
  }
  function rotatePortraitMask() {
    const now = performance.now();
    if (portraitFrame && renderPortraitMask(now) >= 1) {
      cancelAnimationFrame(portraitFrame);
      portraitFrame = 0;
    }
    if (!portraitFrame) {
      portraitBurstStart = renderedPortraitTurn;
      portraitBurstCount = 0;
    }
    if (portraitBurstCount >= 3) return;
    portraitBurstCount += 1;
    if (portraitFrame) cancelAnimationFrame(portraitFrame);
    portraitAnimationFrom = renderedPortraitTurn;
    portraitAnimationTo = portraitBurstStart + portraitBurstCount * 45;
    portraitAnimationStart = now;
    portraitFrame = requestAnimationFrame(portraitStep);
  }
  function activate(index, animate = true) {
    nav.dataset.active = String(index);
    links.forEach((link, position) => {
      const distance = Math.abs(position - index);
      const fromWidth = link.getBoundingClientRect().width;
      widthAnimations.get(link)?.cancel();
      link.style.width = `calc(100% - ${distance * step}px)`;
      const toWidth = nav.getBoundingClientRect().width - distance * step;
      if (animate && Math.abs(fromWidth - toWidth) > 0.5) {
        widthAnimations.set(link, link.animate(
          [{ width: `${fromWidth}px` }, { width: `${toWidth}px` }],
          { duration: 300, easing: 'ease-in-out' }
        ));
      }
      link.style.zIndex = String(links.length - 1 - distance);
      link.classList.toggle('is-active', position === index);
    });
    images.forEach((image, position) => {
      image.classList.toggle('is-visible', position === index);
      image.setAttribute('aria-hidden', String(position !== index));
    });
  }

  links.forEach((link, index) => {
    link.addEventListener('pointerenter', (event) => {
      activate(index);
      const pointerPosition = `${event.clientX},${event.clientY}`;
      if (event.pointerType === 'touch' || lastPointerPosition === pointerPosition) return;
      lastPointerPosition = pointerPosition;
      rotatePortraitMask();
      const badge = link.querySelector('.transformation-editorial-187__arrow-badge');
      if (!badge) return;
      badge.classList.add('is-expanded');
      const nextTurn = (badgeTurns.get(badge) || 0) + 180;
      badgeTurns.set(badge, nextTurn);
      badge.style.setProperty('--badge-turn', `${nextTurn}deg`);
    });
    link.addEventListener('focus', () => activate(index));
  });
  nav.addEventListener('pointerleave', () => {
    lastPointerPosition = '';
  });
  activate(0, false);
})();
