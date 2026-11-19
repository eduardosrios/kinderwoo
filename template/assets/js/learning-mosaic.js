(() => {
  'use strict';
  document.querySelectorAll(':is([data-reference-section="231"], [data-reference-section="231b"], [data-reference-section="231c"], [data-reference-section="231d"])').forEach(section => {
  const tracks = Array.from(section.querySelectorAll('.learning-mosaic__track'));
  const buttons = Array.from(section.querySelectorAll('[data-gallery-direction]'));
  if (tracks.length !== 2 || buttons.length !== 2) return;
  const counts = tracks.map(track => track.children.length);
  const phases = [0, 0];
  let moving = false;
  const stride = track => track.firstElementChild.getBoundingClientRect().width;
  const offset = (track, index, phase) => {
    const step = stride(track);
    const photoWidth = track.querySelector('img').getBoundingClientRect().width;
    return -(counts[index] + phase) * step - (index === 0 || section.dataset.referenceSection === '231b' ? photoWidth / 2 : 0);
  };
  const place = () => tracks.forEach((track, index) => {
    track.style.transform = `translate3d(${offset(track, index, phases[index])}px, 0, 0)`;
  });
  tracks.forEach(track => {
    const photos = Array.from(track.children);
    const fragment = document.createDocumentFragment();
    for (let repeat = 0; repeat < 4; repeat++) {
      photos.forEach(photo => {
        const copy = photo.cloneNode(true);
        if (repeat !== 1) copy.setAttribute('aria-hidden', 'true');
        fragment.append(copy);
      });
    }
    track.replaceChildren(fragment);
  });
  const move = async direction => {
    if (moving) return;
    moving = true;
    section.setAttribute('aria-busy', 'true');
    buttons.forEach(button => { button.disabled = true; });
    const nextPhases = phases.map((phase, index) => phase + (index === 0 ? direction : -direction));
    const animations = tracks.map((track, index) => track.animate([
      {transform: `translate3d(${offset(track, index, phases[index])}px, 0, 0)`},
      {transform: `translate3d(${offset(track, index, nextPhases[index])}px, 0, 0)`}
    ], {duration: 650, easing: 'cubic-bezier(.45, 0, .2, 1)', fill: 'forwards'}));
    await Promise.all(animations.map(animation => animation.finished));
    nextPhases.forEach((phase, index) => { phases[index] = (phase + counts[index]) % counts[index]; });
    place();
    animations.forEach(animation => animation.cancel());
    buttons.forEach(button => { button.disabled = false; });
    section.removeAttribute('aria-busy');
    moving = false;
  };
  buttons.forEach(button => button.addEventListener('click', () => move(button.dataset.galleryDirection === 'next' ? 1 : -1)));
  new ResizeObserver(() => { if (!moving) place(); }).observe(section);
  place();
  });
})();
