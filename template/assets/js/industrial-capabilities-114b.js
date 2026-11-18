(function () {
  "use strict";
  const cards = Array.from(document.querySelectorAll(':is([data-reference-section="114b"], [data-reference-section="114c"]) article'));
  if (!cards.length) return;

  function positionIcons() {
    const positions = cards.map(function (card) {
      const image = card.querySelector("img");
      const photo = image.closest(".capability-photo") || image;
      const imageFirst = card.firstElementChild === photo;
      const upper = imageFirst ? photo : card.querySelector("p");
      const lower = imageFirst ? card.querySelector("h3") : photo;
      return (upper.getBoundingClientRect().bottom + lower.getBoundingClientRect().top) / 2 - card.getBoundingClientRect().top;
    });
    cards.forEach(function (card, index) {
      card.style.setProperty("--capability-icon-y", positions[index] + "px");
    });
  }

  const observer = new ResizeObserver(positionIcons);
  cards.forEach(function (card) { observer.observe(card); });
  document.fonts.ready.then(positionIcons);
  positionIcons();
})();
