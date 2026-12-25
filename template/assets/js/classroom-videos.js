(() => {
  'use strict';

  const triggers = [...document.querySelectorAll('.classroom-peek .classroom-peek-play, [data-classroom-gallery]')];
  if (!triggers.length) return;
  let trigger = triggers[0];

  const videos = ['uz2z3o06-9Q', '5nLr4aEAeDM', 'QH4IkDM9jGU'];
  let gallery;
  let player;
  let externalLink;
  let choices;

  const selectVideo = index => {
    player.src = `https://www.youtube-nocookie.com/embed/${videos[index]}?autoplay=1&rel=0`;
    player.title = `Classroom video ${index + 1}`;
    externalLink.href = `https://www.youtube.com/watch?v=${videos[index]}`;
    choices.forEach((button, current) => button.setAttribute('aria-pressed', String(current === index)));
  };

  const createGallery = () => {
    gallery = document.createElement('dialog');
    gallery.className = 'classroom-video-gallery';
    gallery.id = 'classroom-video-gallery';
    gallery.setAttribute('aria-labelledby', 'classroom-video-gallery-title');
    gallery.innerHTML = `
      <div class="classroom-video-gallery__heading">
        <h2 id="classroom-video-gallery-title">Video gallery</h2>
        <button class="classroom-video-gallery__close" type="button" aria-label="Close video gallery"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
      </div>
      <iframe class="classroom-video-gallery__player" title="Classroom video 1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      <div class="pt-4"><div class="row g-4">
        ${videos.map((_, index) => `<div class="col-4"><div class="column-content"><button class="classroom-video-gallery__choice" type="button" aria-pressed="false"><i class="fa-solid fa-play" aria-hidden="true"></i> Video ${index + 1}</button></div></div>`).join('')}
      </div></div>
      <a class="classroom-video-gallery__external" target="_blank" rel="noopener noreferrer">Open on YouTube <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`;
    document.body.append(gallery);
    player = gallery.querySelector('iframe');
    externalLink = gallery.querySelector('.classroom-video-gallery__external');
    choices = [...gallery.querySelectorAll('.classroom-video-gallery__choice')];
    choices.forEach((button, index) => button.addEventListener('click', () => selectVideo(index)));
    gallery.querySelector('.classroom-video-gallery__close').addEventListener('click', () => gallery.close());
    gallery.addEventListener('click', event => {
      if (event.target !== gallery) return;
      const bounds = gallery.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) gallery.close();
    });
    gallery.addEventListener('close', () => {
      player.removeAttribute('src');
      trigger.focus({ preventScroll: true });
    });
  };

  triggers.forEach(button => {
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-controls', 'classroom-video-gallery');
  button.setAttribute('aria-label', 'Open classroom video gallery');
  button.addEventListener('click', () => {
    trigger = button;
    if (!gallery) createGallery();
    if (gallery.open) return;
    selectVideo(0);
    gallery.showModal();
  });
  });
})();
