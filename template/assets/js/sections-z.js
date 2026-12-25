// Query imported layouts across their original and repositioned containers.
function getKinderwooLayoutScope(selector) {
  const roots = [...document.querySelectorAll(selector)];
  if (!roots.length) return null;
  if (roots.length === 1) return roots[0];
  return {
    querySelector: selector => roots.map(root => root.querySelector(selector)).find(Boolean) || null,
    querySelectorAll: selector => roots.flatMap(root => [...root.querySelectorAll(selector)]),
    contains: element => roots.some(root => root.contains(element)),
    addEventListener: (...args) => roots.forEach(root => root.addEventListener(...args))
  };
}

/* Kinderwoo program layout interactions. */
const kinderwooZControls = [{"code":"80bz","tools":[{"label":"C","href":"http://localhost/templates/agro/referencias/references-used/body-content/section%2080/cutted-section/cutted-13.jpg"},{"label":"O","href":"http://localhost/templates/agro/referencias/references-used/body-content/section%2080/cutted-section/cutted-13.jpg"}],"equivalence":"E14"},{"code":"H1z","tools":[{"label":"C","href":"http://localhost/templates/barber/referencias/references-used/hero/cutted-section/cutted-06.jpg"},{"label":"O","href":"http://localhost/templates/barber/referencias/final-references/cutted-06.jpg"}],"equivalence":null},{"code":"247bz","tools":[{"label":"C","href":"http://localhost/templates/barber/tmp/featured-244-assets/full-sleeve-shirt.webp"},{"label":"O","href":"http://localhost/templates/barber/tmp/featured-244-assets/full-sleeve-shirt.webp"}],"equivalence":null},{"code":"248bz","tools":[{"label":"C","href":"http://localhost/templates/barber/template/assets/images/grooming-product-01.webp"},{"label":"O","href":"http://localhost/templates/barber/template/assets/images/grooming-product-01.webp"}],"equivalence":null},{"code":"80z","tools":[{"label":"C","href":"http://localhost/templates/dermatology/referencias/references-used/body-content/section%2080/cutted-section/cutted-01.jpg"},{"label":"O","href":"http://localhost/templates/dermatology/referencias/references-used/body-content/section%2080/cutted-section/cutted-01.jpg"}],"equivalence":"E6"},{"code":"126xz","tools":[{"label":"C","href":"http://localhost/templates/industrial/referencias/references-used/body-content/section%20126/cutted-section/cutted-55.jpg"},{"label":"O","href":"http://localhost/templates/industrial/referencias/references-used/body-content/section%20126/cutted-section/cutted-55.jpg"}],"equivalence":null},{"code":"195z","tools":[{"label":"C","href":"http://localhost/templates/dermatology/referencias/references-used/body-content/section%20195/cutted-section/cutted-01.jpg"},{"label":"O","href":"http://localhost/templates/dermatology/referencias/references-used/body-content/section%2013/original/top%2027%20-%20dribbble-092-body-03-27326950-lunera-skin-skincare-website-design.png"}],"equivalence":"E3"},{"code":"74xz","tools":[{"label":"C","href":"http://localhost/templates/industrial/referencias/references-used/body-content/section%2074/cutted-section/cutted-02.jpg"},{"label":"O","href":"http://localhost/templates/industrial/referencias/references-used/body-content/section%2074/cutted-section/cutted-02.jpg"}],"equivalence":null},{"code":"208xz","tools":[{"label":"C","href":"http://localhost/templates/dermatology/referencias/references-used/body-content/section%20208/cutted-section/cutted-01.jpg"},{"label":"O","href":"http://localhost/templates/dermatology/referencias/references-used/body-content/section%2024/original/top%2036%20-%20dribbble-231-body-03-25547178-Skincare-Clinic-Landing-Page.jpg"}],"equivalence":"E15"},{"code":"78z","tools":[{"label":"C","href":"http://localhost/templates/barber/referencias/references-used/body-content/section%2078/cutted-section/aacutted-08.jpg"},{"label":"O","href":"http://localhost/templates/barber/referencias/final-references/top%2020/top%205/handpicked/aacutted-08.jpg"}],"equivalence":"E20"},{"code":"158z","tools":[{"label":"C","href":"http://localhost/templates/hospital/referencias/references-used/body-content/section%20158/cutted-section/cutted-86.jpg"},{"label":"O","href":"http://localhost/templates/hospital/referencias/final-references/top%2039%20-%20behance-052-vireon-medical-center-healthcare-wordpress-theme-body-04-22f6be2b.webp"}],"equivalence":"E20"},{"code":"244z","tools":[{"label":"C","href":"http://localhost/templates/barber/tmp/featured-244-source-1.png"},{"label":"O","href":"http://localhost/templates/barber/tmp/featured-244-source-2.png"}],"equivalence":null},{"code":"245z","tools":[{"label":"C","href":"http://localhost/templates/barber/tmp/benefits-245-source.png"},{"label":"O","href":"http://localhost/templates/barber/tmp/benefits-245-source.png"}],"equivalence":null},{"code":"202bz","tools":[{"label":"C","href":"http://localhost/templates/dermatology/referencias/references-used/body-content/section%20202/cutted-section/cutted-01.jpg"},{"label":"O","href":"http://localhost/templates/dermatology/referencias/references-used/body-content/section%2018/original/top%2032%20-%20behance-234-body-02-135922543.webp"}],"equivalence":null},{"code":"145z","tools":[{"label":"C","href":"http://localhost/templates/dermatology/referencias/references-used/body-content/section%20145/cutted-section/cutted-01.jpg"},{"label":"O","href":"http://localhost/templates/dermatology/referencias/final-references/top%2020%20-%20dribbble-132-main-01-27072507-alamonde-skin-clinic-luxury-aesthetic-website-ui.png"}],"equivalence":"E6"},{"code":"H2z","tools":[{"label":"C","href":"http://localhost/templates/Gym/referencias/references-used/hero/cutted-section/hero-cropped.webp"},{"label":"O","href":"http://localhost/templates/Gym/referencias/references-used/hero/original/hero-original.jpg"}],"equivalence":null},{"code":"78-gym-z","tools":[{"label":"C","href":"http://localhost/templates/Gym/referencias/references-used/body-content/0%20New%20Sections/section%2078/cutted-section/section-78-reference.jpg"},{"label":"O","href":"http://localhost/templates/Gym/referencias/final-references/Corpo/parte%206/Untitled-1.jpg"}],"equivalence":"E7"}];

(function(root){
const document = new Proxy(window.document,{get(target,key){if(key==='body')return root.querySelector('.zi-b-body');if(key==='querySelector')return root.querySelector.bind(root);if(key==='querySelectorAll')return root.querySelectorAll.bind(root);if(key==='getElementById')return id=>root.querySelector('#'+CSS.escape(id));const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;}});
/* Arm on first interaction; animate only while the category row is visible and moving. */
(() => {
  'use strict';
  const track = document.querySelector("[data-fidelity=\"H1\"] .zi-b-hero-section__category-track");
  if (!track) return;
  const viewport = track.closest(".zi-b-hero-section__looks");
  const hero = track.closest('[data-fidelity="H1"]');
  const cards = [...track.querySelectorAll(".zi-b-hero-section__category")];
  track.style.setProperty('--category-card-count', cards.length);
  if (cards.length <= 4) return;

  const desktop = matchMedia('(min-width: 992px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const pointerEvent = 'PointerEvent' in window ? 'pointermove' : 'mousemove';
  const startupEvents = [pointerEvent, 'pointerdown', 'scroll', 'wheel', 'touchstart', 'keydown'];
  let visible = false;
  let pointerX = null;
  let position = 0;
  let velocity = 0;
  let leftLimit = 0;
  let rightLimit = 0;
  let screenWidth = 0;
  let needsMeasure = true;
  let frame = 0;
  let previousTime = 0;

  function paint() {
    const renderedPosition = Math.round(position * 1000) / 1000;
    if (position === 0) track.style.removeProperty('transform');
    else track.style.transform = `translate3d(${renderedPosition}px, 0, 0)`;
  }

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    velocity = 0;
    track.style.removeProperty('will-change');
  }

  function measure() {
    const first = cards[0].getBoundingClientRect();
    const last = cards[cards.length - 1].getBoundingClientRect();
    const bounds = hero.getBoundingClientRect();
    const edgeInset = 90;
    screenWidth = document.documentElement.clientWidth;
    leftLimit = Math.max(0, Math.max(0, bounds.left) + edgeInset - first.left + position);
    rightLimit = Math.min(0, Math.min(screenWidth, bounds.right) - edgeInset - last.right + position);
    needsMeasure = false;
  }

  function destination() {
    const middle = screenWidth / 2;
    const x = pointerX === null ? middle : Math.max(0, Math.min(screenWidth - 1, pointerX));
    return x <= middle
      ? leftLimit * (1 - x / middle)
      : rightLimit * ((x - middle) / Math.max(1, screenWidth - 1 - middle));
  }

  function motionAllowed() {
    return !desktop.matches || cards.length > 5;
  }

  function tick(time) {
    frame = 0;
    if (!visible || document.hidden || !motionAllowed()) { stop(); return; }
    if (needsMeasure) measure();
    const target = destination();
    const distance = target - position;
    if (Math.abs(distance) <= .05 && Math.abs(velocity) <= .05) {
      position = target;
      paint();
      stop();
      return;
    }
    const elapsed = previousTime ? Math.min(64, time - previousTime) / 1000 : 0;
    previousTime = time;
    // Keep user-driven easing in both modes; reduced motion settles sooner.
    const response = reducedMotion.matches ? 12 : 7.5;
    // A critically damped spring preserves momentum across pointer updates.
    // Its exact time-step solution eases in from rest and coasts to a gentle stop.
    const offset = position - target;
    const decay = Math.exp(-response * elapsed);
    const momentum = (velocity + response * offset) * elapsed;
    position = target + (offset + momentum) * decay;
    velocity = (velocity - response * momentum) * decay;
    const boundedPosition = Math.max(rightLimit, Math.min(leftLimit, position));
    if (boundedPosition !== position) velocity = 0;
    position = boundedPosition;
    paint();
    frame = requestAnimationFrame(tick);
  }

  function wake() {
    if (!visible || document.hidden || frame || !motionAllowed()) return;
    track.style.willChange = 'transform';
    frame = requestAnimationFrame(tick);
  }

  function rememberPointer(event) {
    if (event.pointerType && !['mouse', 'pen'].includes(event.pointerType)) return;
    pointerX = event.clientX;
    wake();
  }

  function resized() {
    needsMeasure = true;
    if (!motionAllowed()) {
      stop();
      position = 0;
      paint();
      return;
    }
    wake();
  }

  function setVisible(next) {
    visible = next;
    if (visible) { needsMeasure = true; wake(); }
    else stop();
  }

  function activate(event) {
    startupEvents.forEach(type => window.removeEventListener(type, activate));
    if (event.type === pointerEvent || event.type === 'pointerdown') rememberPointer(event);
    window.addEventListener(pointerEvent, rememberPointer, { passive: true });
    window.addEventListener('resize', resized, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else resized();
    });
    reducedMotion.addEventListener('change', wake);
    desktop.addEventListener('change', resized);

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        const entry = entries[entries.length - 1];
        setVisible(entry.isIntersecting && entry.intersectionRect.height > 0);
      });
      observer.observe(viewport);
    } else {
      const checkVisibility = () => {
        const bounds = viewport.getBoundingClientRect();
        setVisible(bounds.bottom > 0 && bounds.top < innerHeight);
      };
      window.addEventListener('scroll', checkVisibility, { passive: true });
      checkVisibility();
    }
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(resized);
      observer.observe(viewport);
    }
  }

  if (track.dataset.categoryMotionPaused === 'true') {
    const holdFirstCards = () => {
      if (motionAllowed()) {
        measure();
        position = leftLimit;
      } else position = 0;
      paint();
    };
    holdFirstCards();
    window.addEventListener('resize', holdFirstCards, { passive: true });
    return;
  }

  startupEvents.forEach(type => window.addEventListener(type, activate, { passive: true }));
})();

})(getKinderwooLayoutScope('.zi-b-html'));


(function(root){
const document = new Proxy(window.document,{get(target,key){if(key==='body')return root.querySelector('.zi-b-body');if(key==='querySelector')return root.querySelector.bind(root);if(key==='querySelectorAll')return root.querySelectorAll.bind(root);if(key==='getElementById')return id=>root.querySelector('#'+CSS.escape(id));const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;}});
(function () {
  'use strict';

  document.querySelectorAll("#discount-products-248, #section-248bz").forEach(function (section) {
    var countdown = section.querySelector('[data-discount-countdown]');
    var configuredEnd = Date.parse(section.dataset.saleEnds);
    var duration = Number(section.dataset.saleDuration);
    var end = Number.isFinite(configuredEnd) ? configuredEnd : Date.now() + duration * 1000;
    var interval;

    function pad(value) {
      return String(value).padStart(2, '0');
    }

    function update() {
      var remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      var days = Math.floor(remaining / 86400);
      var hours = Math.floor(remaining % 86400 / 3600);
      var minutes = Math.floor(remaining % 3600 / 60);
      var seconds = remaining % 60;
      countdown.textContent = pad(days) + 'd : ' + pad(hours) + 'h : ' + pad(minutes) + 'm : ' + pad(seconds) + 's';
      countdown.setAttribute('aria-label', days + ' days, ' + hours + ' hours, ' + minutes + ' minutes, ' + seconds + ' seconds remaining');
      if (remaining === 0) {
        window.clearInterval(interval);
        countdown.setAttribute('aria-label', 'Sale ended');
      }
    }

    update();
    if (end > Date.now()) interval = window.setInterval(update, 1000);
  });
})();

})(getKinderwooLayoutScope('.zi-b-html'));


(function(root){
const document = new Proxy(window.document,{get(target,key){if(key==='body')return root.querySelector('.zi-b-body');if(key==='querySelector')return root.querySelector.bind(root);if(key==='querySelectorAll')return root.querySelectorAll.bind(root);if(key==='getElementById')return id=>root.querySelector('#'+CSS.escape(id));const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;}});
(function () {
  'use strict';

  var section = document.getElementById("section-244z");
  if (!section) return;

  var filters = section.querySelector(".zi-b-barbwoo-featured-catalog__filters");
  var buttons = filters.querySelectorAll('button');
  var products = section.querySelectorAll('[data-catalog-groups]');
  var status = section.querySelector('[role="status"]');

  filters.addEventListener('click', function (event) {
    var button = event.target.closest('[data-catalog-filter]');
    if (!button || button.getAttribute('aria-pressed') === 'true') return;

    var filter = button.dataset.catalogFilter;
    var count = 0;
    buttons.forEach(function (item) {
      item.setAttribute('aria-pressed', String(item === button));
    });
    products.forEach(function (product) {
      var visible = filter === 'all' || product.dataset.catalogGroups.split(' ').includes(filter);
      product.hidden = !visible;
      count += Number(visible);
    });
    status.textContent = count + (count === 1 ? ' product shown' : ' products shown');
  });

  filters.hidden = false;
})();

})(getKinderwooLayoutScope('.zi-b-html'));


(function(root){
const document = new Proxy(window.document,{get(target,key){if(key==='body')return root.querySelector('.zi-b-body');if(key==='querySelector')return root.querySelector.bind(root);if(key==='querySelectorAll')return root.querySelectorAll.bind(root);if(key==='getElementById')return id=>root.querySelector('#'+CSS.escape(id));const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;}});
(function () {
  'use strict';

  var section = document.getElementById("section-158z");
  if (!section) return;

  var revealButton = section.querySelector(".zi-b-body-section-158-more");
  if (!revealButton) return;

  revealButton.addEventListener('click', function () {
    var extraRows = section.querySelectorAll(".zi-b-body-section-158-extra");
    extraRows.forEach(function (row) { row.hidden = false; });
    revealButton.setAttribute('aria-expanded', 'true');
    var restoreFocus = document.activeElement === revealButton;
    revealButton.closest(".zi-b-body-section-158-reveal-row").hidden = true;
    if (restoreFocus && extraRows.length) {
      extraRows[0].querySelector(".zi-b-body-section-158-read-more").focus({ preventScroll: true });
    }
  });
})();

})(getKinderwooLayoutScope('.zi-b-html'));


(function(root){
const document = new Proxy(window.document,{get(target,key){if(key==='body')return root.querySelector('.zi-b-body');if(key==='querySelector')return root.querySelector.bind(root);if(key==='querySelectorAll')return root.querySelectorAll.bind(root);if(key==='getElementById')return id=>root.querySelector('#'+CSS.escape(id));const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;}});
(() => { 'use strict'; const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduced.matches) {
    const targets = [...document.querySelectorAll(".zi-b-craft-import > .zi-b-section-container")];
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, revealObserver) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("zi-b-is-revealed");
          revealObserver.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -10%', threshold: .03 });
      targets.forEach(target => { target.classList.add("zi-b-craft-section-reveal"); observer.observe(target); });
    }
  }
  document.querySelectorAll(".zi-b-craft-import button[data-button-href]").forEach(button => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.buttonHref.slice(1));
      if (!target) return;
      target.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', button.dataset.buttonHref);
    });
  });
  const previewPhotos = ["hero-child-1.jpg", "hero-child-2.jpg", "hero-child-3.jpg", "study-child.webp", "infant-care.webp"];
  document.querySelectorAll(".zi-b-craft-import.zi-b-body-section-126").forEach(section => {
    const links = [...section.querySelectorAll(".zi-b-body-section-126__media a")];
    const images = [...section.querySelectorAll(".zi-b-body-section-126__preview")];
    const initial = section.querySelector(".zi-b-body-section-126__iso");
    let letterAnimation = null;
    let letterPhase = 'idle';
    let requestedLetter = '';
    const updateInitial = async (link, animate = true) => {
      if (!initial) return;
      const letter = link.querySelector('span').textContent.trim().charAt(0).toLocaleUpperCase();
      if (letter === requestedLetter) return;
      requestedLetter = letter;
      if (!animate || section.id !== "section-126xz" || !initial.animate) {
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
    updateInitial(links.find(link => link.classList.contains("zi-b-is-active")) || links[0], false);
    let revision = 0;
    let current = images.find(image => image.classList.contains("zi-b-is-current")) || images[0];
    let fading = Promise.resolve();
    links.forEach((link, index) => {
      const select = async () => {
        const request = ++revision;
        links.forEach((item, i) => { item.classList.toggle("zi-b-is-active", i === index); if (i === index) item.setAttribute('aria-current', 'true'); else item.removeAttribute('aria-current'); });
        updateInitial(link);
        const source = new URL(`assets/images/${previewPhotos[index]}`, document.baseURI).href;
        if (current.src === source) return;
        const preload = new Image();
        preload.src = source;
        try { await preload.decode(); } catch (_) { return; }
        await fading;
        if (request !== revision) return;
        const next = images.find(image => image !== current);
        next.src = source;
        try { await next.decode(); } catch (_) { return; }
        if (request !== revision) return;
        getComputedStyle(next).opacity;
        requestAnimationFrame(() => {
          if (request !== revision) return;
          images.forEach(image => {
            const active = image === next;
            image.classList.toggle("zi-b-is-current", active);
            image.alt = active ? `${link.textContent.trim()} at Kinderwoo` : '';
            if (active) image.removeAttribute('aria-hidden'); else image.setAttribute('aria-hidden', 'true');
          });
          current = next;
          fading = Promise.all(next.getAnimations().map(animation => animation.finished.catch(() => {})));
        });
      };
      link.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') select(); });
      link.addEventListener('focus', select);
      link.addEventListener('click', event => { event.preventDefault(); select(); });
    });
  });

})();
})(getKinderwooLayoutScope('.zi-b-html'));


(function(root){
const document = new Proxy(window.document,{get(target,key){if(key==='body')return root.querySelector('.zi-b-body');if(key==='querySelector')return root.querySelector.bind(root);if(key==='querySelectorAll')return root.querySelectorAll.bind(root);if(key==='getElementById')return id=>root.querySelector('#'+CSS.escape(id));const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;}});
(() => {
  const section = document.querySelector("#section-195z");
  if (!section) return;

  const left = section.querySelector(".zi-b-editorial-testimonial-195__side--left > .zi-b-bootstrap-column-content");
  const right = section.querySelector(".zi-b-editorial-testimonial-195__side--right > .zi-b-bootstrap-column-content");
  const peopleContainer = section.querySelector(".zi-b-editorial-testimonial-195__people");
  const center = section.querySelector(".zi-b-editorial-testimonial-195__center > .zi-b-bootstrap-column-content");
  const rating = left?.querySelector(".zi-b-editorial-testimonial-195__rating");
  const mobileRating = center?.querySelector(".zi-b-editorial-testimonial-195__rating--mobile");
  const quote = center?.querySelector('blockquote');
  const counter = section.querySelector(".zi-b-editorial-testimonial-195__counter");
  const identities = [left?.querySelector(".zi-b-editorial-testimonial-195__identity"), ...peopleContainer?.querySelectorAll(".zi-b-editorial-testimonial-195__identity") || []];
  if (!left || !right || !center || !rating || !mobileRating || !quote || !counter || identities.length !== 5 || identities.some(node => !node)) return;

  const testimonials = [
    {
      name: 'Adam J.',
      rating: '4.9',
      quote: "Our child feels happier, more confident, and excited to learn thanks to Kinderwoo’s thoughtful care and personal attention."
    },
    {
      name: 'Alex P.',
      rating: '4.5',
      quote: "The team listened to our family and created a welcoming learning routine that fits our child’s everyday needs."
    },
    {
      name: 'Miles K.',
      rating: '4.7',
      quote: "A caring classroom, playful discovery, and helpful advice. Every part of our child’s day feels thoughtfully considered."
    },
    {
      name: 'Sam L.',
      rating: '4.8',
      quote: "Our child is happy, new friendships are growing, and the caring team makes mornings much easier."
    },
    {
      name: 'Noah T.',
      rating: '5.0',
      quote: "From our first visit to every new discovery, Kinderwoo makes our family feel at home."
    }
  ].map((person, index) => ({ ...person, node: identities[index] }));

  testimonials.forEach(person => {
    if (person.node.querySelector(".zi-b-editorial-testimonial-195__person-rating")) return;
    const badge = document.createElement('span');
    badge.className = "zi-b-editorial-testimonial-195__person-rating";
    badge.setAttribute('role', 'img');
    badge.setAttribute('aria-label', `Rated ${person.rating} out of 5`);
    badge.textContent = person.rating;
    person.node.append(badge);
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrowScreen = window.matchMedia('(max-width: 850px)');
  let current = 0;
  let busy = false;

  function updateRating(node, value) {
    node.querySelector('span').textContent = value;
    node.setAttribute('aria-label', `Rated ${value} out of 5`);
  }

  function updateContent(person) {
    updateRating(rating, person.rating);
    updateRating(mobileRating, person.rating);
    updateQuote(person);
  }

  function updateQuote(person) {
    const quoteMark = quote.querySelector(".zi-b-editorial-testimonial-195__quote-mark");
    quote.replaceChildren(quoteMark, document.createTextNode(` ${person.quote}`));
  }

  function updateCounter(index) {
    counter.textContent = `${index + 1} of ${testimonials.length}`;
  }

  function updatePeople(index) {
    const active = testimonials[index];
    const following = [testimonials[(index + 1) % testimonials.length], testimonials[(index + 2) % testimonials.length]];
    const queued = testimonials.filter(person => person !== active && !following.includes(person));
    left.insertBefore(active.node, rating);
    peopleContainer.replaceChildren(...following.map(person => person.node), ...queued.map(person => person.node));
    active.node.classList.remove("zi-b-is-queued");
    active.node.removeAttribute('aria-hidden');
    active.node.removeAttribute('role');
    active.node.removeAttribute('tabindex');
    active.node.removeAttribute('aria-label');
    following.forEach(person => {
      person.node.classList.remove("zi-b-is-queued");
      person.node.removeAttribute('aria-hidden');
      person.node.setAttribute('role', 'button');
      person.node.setAttribute('tabindex', '0');
      person.node.setAttribute('aria-label', `Show testimonial from ${person.name}`);
    });
    queued.forEach(person => {
      person.node.classList.add("zi-b-is-queued");
      person.node.setAttribute('aria-hidden', 'true');
      person.node.removeAttribute('role');
      person.node.removeAttribute('tabindex');
      person.node.removeAttribute('aria-label');
    });
  }

  function matchFlightTypography(flight, source) {
    const sourceStyle = getComputedStyle(source.querySelector('strong'));
    const flightText = flight.querySelector('strong');
    ['color', 'font-family', 'font-size', 'font-weight', 'font-style', 'line-height', 'letter-spacing'].forEach(property => {
      flightText.style.setProperty(property, sourceStyle.getPropertyValue(property), 'important');
    });
  }

  const starAnimations = new Set();
  function spinIncomingStars(flight, node, travelDuration) {
    if (!window.matchMedia('(min-width: 992px)').matches) return;
    const startTime = document.timeline.currentTime;
    const duration = travelDuration + 1000;
    const settlingEase = `cubic-bezier(.333333, ${1000 / travelDuration / 3}, .666667, 1)`;
    [flight, node].forEach(target => {
      const animation = target.animate([
        { transform: 'translateX(-50%) rotate(0deg)', offset: 0, easing: 'linear' },
        { transform: 'translateX(-50%) rotate(-360deg)', offset: travelDuration / duration, easing: settlingEase },
        { transform: 'translateX(-50%) rotate(-720deg)', offset: 1 }
      ], { duration, pseudoElement: '::before', fill: 'both' });
      animation.id = 'barbwoo-195-star-spin';
      animation.startTime = startTime;
      starAnimations.add(animation);
      animation.finished.then(() => {
        animation.cancel();
        starAnimations.delete(animation);
      }, () => starAnimations.delete(animation));
    });
  }

  function moveCircles(previousRects, previousQueued, outgoing, incoming, direction, travelDuration) {
    const flights = [];
    if (narrowScreen.matches) return { animations: [], flights };
    const animations = testimonials.map(person => {
      if (direction === 'next' && person === outgoing) return null;
      const node = person.node;
      const from = previousRects.get(node);
      const to = node.getBoundingClientRect();
      const dx = from.left - to.left;
      const dy = from.top - to.top;
      if (node.classList.contains("zi-b-is-queued")) return null;
      if (previousQueued.get(node) && person !== incoming) {
        return node.animate([
          { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(.9)` },
          { opacity: 1, transform: 'translate(0, 0) scale(1)' }
        ], { duration: 180, delay: 350, easing: 'ease-out', fill: 'both' });
      }
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return null;
      if (person === incoming) {
        const flight = node.cloneNode(true);
        flight.classList.remove("zi-b-is-queued");
        flight.removeAttribute('aria-hidden');
        flight.querySelector(".zi-b-editorial-testimonial-195__person-rating")?.remove();
        flight.classList.add("zi-b-is-flying-active","zi-b-groom-import");
        Object.assign(flight.style, {
          position: 'fixed', left: `${from.left}px`, top: `${from.top}px`,
          width: `${from.width}px`, height: `${from.height}px`, margin: '0',
          zIndex: '10000', pointerEvents: 'none', border: '0', background: "#172525"
        });
        matchFlightTypography(flight, left.querySelector(".zi-b-editorial-testimonial-195__identity"));
        document.body.append(flight);
        node.style.visibility = 'hidden';
        spinIncomingStars(flight, node, travelDuration);
        flights.push(flight);
        return flight.animate([
          { transform: 'translate(0, 0)' },
          { transform: `translate(${-dx}px, ${-dy}px)` }
        ], { duration: travelDuration, easing: 'cubic-bezier(.45, 0, .55, 1)', fill: 'forwards' });
      }
      return node.animate([
        { transform: `translate(${dx}px, ${dy}px)` },
        { transform: 'translate(0, 0)' }
      ], { duration: travelDuration, easing: 'cubic-bezier(.45, 0, .55, 1)', fill: 'both' });
    }).filter(Boolean);
    return { animations, flights };
  }

  async function replaceContent(node, update, delay, exitDuration, entryDuration) {
    const exit = node.animate([{ opacity: 1 }, { opacity: 0 }], {
      delay, duration: exitDuration, easing: 'ease-in', fill: 'both'
    });
    await exit.finished;
    node.style.opacity = '0';
    exit.cancel();
    update();
    const entry = node.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: entryDuration, easing: 'ease-out', fill: 'both'
    });
    await entry.finished;
    entry.cancel();
    node.style.opacity = '';
  }

  function holdOutgoing(node, rect) {
    const hold = node.cloneNode(true);
    hold.classList.add("zi-b-is-flying-active","zi-b-groom-import");
    hold.querySelector(".zi-b-editorial-testimonial-195__person-rating")?.remove();
    Object.assign(hold.style, {
      position: 'fixed', left: `${rect.left}px`, top: `${rect.top}px`,
      width: `${rect.width}px`, height: `${rect.height}px`, margin: '0',
      zIndex: '10000', pointerEvents: 'none', border: '0', background: "#172525"
    });
    matchFlightTypography(hold, node);
    document.body.append(hold);
    return hold;
  }

  async function show(index, direction = 'next') {
    if (busy || index === current) return;
    busy = true;
    starAnimations.forEach(animation => animation.cancel());
    starAnimations.clear();
    const content = [rating, mobileRating, quote];
    const outgoing = testimonials[current];
    const incoming = testimonials[index];
    const animate = !narrowScreen.matches;
    const showOutgoingOnRight = animate && direction === 'next';
    const travelDuration = reducedMotion.matches ? 580 : 680;

    let flights = [];
    try {
      const previousRects = new Map(testimonials.map(person => [person.node, person.node.getBoundingClientRect()]));
      const previousQueued = new Map(testimonials.map(person => [person.node, person.node.classList.contains("zi-b-is-queued")]));
      if (showOutgoingOnRight) {
        flights.push(holdOutgoing(outgoing.node, previousRects.get(outgoing.node)));
        outgoing.node.style.opacity = '0';
      }
      updatePeople(index);
      current = index;
      if (!animate) {
        updateContent(incoming);
        updateCounter(index);
        return;
      }

      updateRating(mobileRating, incoming.rating);
      const moving = moveCircles(previousRects, previousQueued, outgoing, incoming, direction, travelDuration);
      flights.push(...moving.flights);
      const transitions = [
        replaceContent(quote, () => {
          updateQuote(incoming);
          updateCounter(index);
        }, 270, 110, 180),
        replaceContent(rating, () => updateRating(rating, incoming.rating), 390, 110, 190)
      ];
      if (showOutgoingOnRight) {
        const holdFade = flights[0].animate([{ opacity: 1 }, { opacity: 0 }], {
          delay: 400, duration: 140, easing: 'ease-in', fill: 'both'
        });
        transitions.push(holdFade.finished);
      }
      await Promise.all([...moving.animations.map(animation => animation.finished), ...transitions]);
      moving.animations.forEach(animation => animation.cancel());
      testimonials.forEach(person => { person.node.style.visibility = ''; });
    } finally {
      flights.forEach(flight => {
        flight.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
        flight.remove();
      });
      testimonials.forEach(person => {
        person.node.style.zIndex = '';
        person.node.style.opacity = '';
        person.node.style.visibility = '';
        person.node.classList.remove("zi-b-is-flying-active");
        person.node.querySelector('strong').style.removeProperty('color');
        person.node.getAnimations().filter(animation => animation.id !== 'barbwoo-195-star-spin').forEach(animation => animation.cancel());
      });
      content.forEach(node => {
        node.style.opacity = '';
        node.getAnimations().forEach(animation => animation.cancel());
      });
      busy = false;
    }
  }

  peopleContainer.addEventListener('click', event => {
    const node = event.target.closest(".zi-b-editorial-testimonial-195__identity");
    const index = testimonials.findIndex(person => person.node === node);
    if (index >= 0) show(index, 'next');
  });
  peopleContainer.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const node = event.target.closest(".zi-b-editorial-testimonial-195__identity");
    const index = testimonials.findIndex(person => person.node === node);
    if (index < 0) return;
    event.preventDefault();
    show(index, 'next');
  });

  quote.setAttribute('aria-live', 'polite');
  updatePeople(0);
  updateCounter(0);
})();
})(getKinderwooLayoutScope('.zi-b-html'));


(function(root){
const document = new Proxy(window.document,{get(target,key){if(key==='body')return root.querySelector('.zi-d-body');if(key==='querySelector')return root.querySelector.bind(root);if(key==='querySelectorAll')return root.querySelectorAll.bind(root);if(key==='getElementById')return id=>root.querySelector('#'+CSS.escape(id));const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;}});
(() => {
  const section = document.querySelector("#section-145z");
  const figure = section?.querySelector(".zi-d-signature-treatments-layout figure");
  const firstPhoto = figure?.querySelector('img');
  const topCards = [...section?.querySelectorAll(".zi-d-signature-treatment-categories > a:not(.zi-d-signature-treatments-shop)") || []];
  const priceRows = [...section?.querySelectorAll(".zi-d-signature-treatment-prices li") || []];
  const targets = [...topCards, ...priceRows];
  if (!figure || !firstPhoto || targets.length !== 8) return;

  const priceTags = priceRows.map(row => row.lastElementChild);
  priceTags.forEach(tag => tag.classList.add('signature-treatment-price-tag'));
  const priceTagDesktop = window.matchMedia('(min-width: 992px)');
  const sizePriceTags = () => {
    section.style.removeProperty('--signature-treatment-price-tag-width');
    if (!priceTagDesktop.matches) return;
    const width = Math.ceil(Math.max(68, ...priceTags.map(tag => tag.getBoundingClientRect().width)));
    section.style.setProperty('--signature-treatment-price-tag-width', `${width}px`);
  };
  sizePriceTags();
  document.fonts.ready.then(sizePriceTags);
  priceTagDesktop.addEventListener('change', sizePriceTags);
  new ResizeObserver(sizePriceTags).observe(priceRows[0].parentElement);
  new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) sizePriceTags();
  }).observe(priceRows[0].parentElement);
  const priceTagContent = new MutationObserver(sizePriceTags);
  priceTags.forEach(tag => priceTagContent.observe(tag, { childList: true, characterData: true, subtree: true }));

  const photos = [
    { src: firstPhoto.getAttribute('src'), description: "Play, learning, and discovery at Kinderwoo" },
    { src: "assets/images/hero-child-3.jpg", description: "Play, learning, and discovery at Kinderwoo" },
    { src: "assets/images/study-child.webp", description: "Play, learning, and discovery at Kinderwoo" },
    { src: "assets/images/infant-care.webp", description: "Play, learning, and discovery at Kinderwoo" },
    { src: "assets/images/teacher-portrait.webp", description: "Play, learning, and discovery at Kinderwoo" },
    { src: "assets/images/family-testimonial.webp", description: "Play, learning, and discovery at Kinderwoo" },
    { src: "assets/images/cookery-course.webp", description: "Play, learning, and discovery at Kinderwoo" },
    { src: "assets/images/hero-child-1.jpg", description: "Play, learning, and discovery at Kinderwoo" }
  ];

  figure.classList.add("zi-d-signature-treatments-deck");
  figure.setAttribute('role', 'img');
  figure.setAttribute('aria-live', 'polite');
  const existingPhotos = [...figure.querySelectorAll("img")];
  const cards = photos.map((photo, index) => {
    const image = existingPhotos[index] || document.createElement('img');
    if (index !== 0) {
      image.src = photo.src;
      image.loading = 'eager';
      image.decoding = 'async';
      figure.append(image);
    }
    image.alt = '';
    image.setAttribute('aria-hidden', 'true');
    image.classList.add("zi-d-signature-treatments-deck__photo");
    image.style.zIndex = String(index + 1);
    return image;
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let weights = photos.map((_, index) => index === 0 ? 1 : 0);
  let scales = photos.map((_, index) => index === 0 ? 1 : 1.035);
  let requested = 0;
  let frame = 0;
  let ready = false;

  function render() {
    let coverage = 0;
    cards.forEach((image, index) => {
      coverage += weights[index];
      // Preserve an opaque image beneath the dissolve, including interrupted hovers.
      image.style.opacity = String(coverage > 0 ? weights[index] / coverage : 0);
      image.style.transform = reducedMotion.matches ? 'none' : `scale(${scales[index]})`;
    });
  }

  function settle(index) {
    frame = 0;
    weights = photos.map((_, photoIndex) => photoIndex === index ? 1 : 0);
    scales = photos.map((_, photoIndex) => photoIndex === index ? 1 : 1.035);
    render();
    figure.dataset.activeImage = String(index);
    figure.setAttribute('aria-label', photos[index].description);
  }

  function moveTo(index) {
    cancelAnimationFrame(frame);
    // Start from the current blend so rapid hovering never queues old transitions.
    const startWeights = weights.slice();
    const startScales = scales.slice();
    const duration = reducedMotion.matches ? 300 : 900;
    let startedAt;
    function animate(now) {
      startedAt ??= now;
      const progress = Math.min(1, (now - startedAt) / duration);
      if (progress === 1) {
        settle(index);
        return;
      }
      const eased = progress * progress * (3 - 2 * progress);
      weights = startWeights.map((weight, photoIndex) => weight * (1 - eased) + (photoIndex === index ? eased : 0));
      scales = startScales.map((scale, photoIndex) => {
        const destination = photoIndex === index ? 1 : 1.015;
        return scale + (destination - scale) * eased;
      });
      render();
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  function activate(index) {
    if (index === requested) return;
    requested = index;
    if (ready) moveTo(index);
  }

  targets.forEach((target, index) => {
    target.addEventListener('pointerenter', () => activate(index));
    target.addEventListener('focus', () => activate(index));
    if (index < topCards.length) return;
    target.tabIndex = 0;
    target.setAttribute('role', 'button');
    target.setAttribute('aria-label', `Show photo for ${target.textContent.trim().replace(/\s+/g, ' ')}`);
    target.addEventListener('click', () => activate(index));
    target.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      activate(index);
    });
  });

  settle(0);
  Promise.allSettled(cards.map(image => image.decode())).then(() => {
    ready = true;
    if (requested !== 0) moveTo(requested);
  });
})();

})(getKinderwooLayoutScope('.zi-d-html'));


(function(root){
const document = new Proxy(window.document,{get(target,key){if(key==='body')return root.querySelector('.zi-g-body');if(key==='querySelector')return root.querySelector.bind(root);if(key==='querySelectorAll')return root.querySelectorAll.bind(root);if(key==='getElementById')return id=>root.querySelector('#'+CSS.escape(id));const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;}});
function bindHeroFeatureCardToggles() {
    document.querySelectorAll(".zi-g-hero-feature-more").forEach(function (button) {
      const grid = button.closest(".zi-g-hero-feature-cards");
      const cards = [...grid.querySelectorAll(".zi-g-hero-feature-card--extra")];
      const allCards = [...grid.querySelectorAll(".zi-g-hero-feature-card")];
      let cardWidth = 0;

      function layoutExpandedCards() {
        const availableWidth = grid.parentElement.getBoundingClientRect().width;
        const columns = Math.min(5, Math.max(1, Math.floor((availableWidth + 0.5) / cardWidth)));

        grid.style.setProperty("--hero-feature-columns", String(columns));
        allCards.forEach(function (card, index) {
          card.classList.toggle("zi-g-is-row-start", index % columns === 0);
          card.classList.toggle("zi-g-is-first-row", index < columns);
        });
        grid.dispatchEvent(new CustomEvent("hero-feature-layout"));
      }

      button.addEventListener("click", function () {
        cardWidth = parseFloat(getComputedStyle(grid).getPropertyValue("--hero-feature-card-width")) || 260;
        button.setAttribute("aria-expanded", "true");
        cards.forEach(function (card) {
          card.hidden = false;
        });
        grid.classList.add("zi-g-is-expanded");
        button.hidden = true;
        layoutExpandedCards();

        if ("ResizeObserver" in window) {
          const observer = new ResizeObserver(layoutExpandedCards);
          observer.observe(grid.parentElement);
        } else {
          window.addEventListener("resize", layoutExpandedCards);
        }
      }, { once: true });
    });
  }
function bindHeroFeatureCardHighlights() {
    document.querySelectorAll(".zi-g-hero-feature-cards").forEach(function (grid) {
      const targets = [...grid.querySelectorAll(".zi-g-hero-feature-card, .zi-g-hero-feature-more")];
      const firstCard = grid.querySelector(".zi-g-hero-feature-card");
      let activeTarget = firstCard;
      let staticFrame = 0;

      function isVisible(target) {
        return target && !target.hidden && target.offsetParent !== null;
      }

      function setHighlight(target, animate) {
        const nextTarget = isVisible(target) ? target : firstCard;

        if (!nextTarget) {
          return;
        }

        grid.classList.toggle("zi-g-is-highlight-static", !animate);
        grid.style.setProperty("--hero-feature-highlight-x", nextTarget.offsetLeft + "px");
        grid.style.setProperty("--hero-feature-highlight-y", nextTarget.offsetTop + "px");
        grid.style.setProperty("--hero-feature-highlight-width", nextTarget.offsetWidth + "px");
        grid.style.setProperty("--hero-feature-highlight-height", nextTarget.offsetHeight + "px");
        grid.classList.add("zi-g-has-feature-highlight");

        targets.forEach(function (item) {
          item.classList.toggle("zi-g-is-feature-highlight-active", item === nextTarget);
        });

        activeTarget = nextTarget;

        if (!animate) {
          cancelAnimationFrame(staticFrame);
          staticFrame = requestAnimationFrame(function () {
            staticFrame = requestAnimationFrame(function () {
              grid.classList.remove("zi-g-is-highlight-static");
            });
          });
        }
      }

      targets.forEach(function (target) {
        target.addEventListener("pointerenter", function () {
          if (target !== activeTarget && isVisible(target)) {
            setHighlight(target, true);
          }
        });
        target.addEventListener("focus", function () {
          if (isVisible(target)) {
            setHighlight(target, true);
          }
        });
        target.addEventListener("pointerleave", function (event) {
          const nextTarget = event.relatedTarget instanceof Element
            ? event.relatedTarget.closest(".zi-g-hero-feature-card, .zi-g-hero-feature-more")
            : null;

          if (!nextTarget || !grid.contains(nextTarget)) {
            setHighlight(firstCard, true);
          }
        });
      });

      grid.addEventListener("pointerleave", function () {
        setHighlight(firstCard, true);
      });

      grid.addEventListener("focusout", function (event) {
        if (!grid.contains(event.relatedTarget)) {
          setHighlight(firstCard, true);
        }
      });

      grid.addEventListener("hero-feature-layout", function () {
        setHighlight(activeTarget, false);
      });

      setHighlight(firstCard, false);

      if ("ResizeObserver" in window) {
        new ResizeObserver(function () {
          setHighlight(activeTarget, false);
        }).observe(grid);
      } else {
        window.addEventListener("resize", function () {
          setHighlight(activeTarget, false);
        }, { passive: true });
      }
    });
  }
function fitHeroTitles() {
    const titles = [...document.querySelectorAll(".zi-g-hero-title")];
    const copy = titles[0]?.closest(".zi-g-hero__copy");

    if (!titles.length || !copy) {
      return;
    }

    let lastWidth = -1;
    const fit = function (force) {
      const availableWidth = Math.max(copy.clientWidth - 1, 1);

      if (!force && Math.abs(availableWidth - lastWidth) < 0.5) {
        return;
      }

      lastWidth = availableWidth;
      titles.forEach(function (title) {
        title.style.removeProperty("--hero-title-fit");

        const baseSize = parseFloat(window.getComputedStyle(title).fontSize);
        const range = document.createRange();
        range.selectNodeContents(title);
        const textWidth = range.getBoundingClientRect().width;
        range.detach?.();

        if (!baseSize || !textWidth) {
          return;
        }

        const fittedSize = baseSize * availableWidth / textWidth * 1.00470051;
        const fittedSizeValue = fittedSize.toFixed(2) + "px";
        const titleStyle = window.getComputedStyle(title);
        const hero = title.closest(".zi-g-hero");

        title.style.setProperty("--hero-title-fit", fittedSizeValue);
        if (hero && title === hero.querySelector(".zi-g-hero-title")) {
          hero.style.setProperty("--hero-slogan-font-size", fittedSizeValue);
          hero.style.setProperty("--hero-slogan-font-weight", titleStyle.fontWeight);
        }
      });
    };

    fit(true);

    if ("ResizeObserver" in window) {
      new ResizeObserver(function () {
        fit(false);
      }).observe(copy);
    } else {
      window.addEventListener("resize", function () {
        fit(true);
      }, { passive: true });
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(function () {
        fit(true);
      });
    }
  }
bindHeroFeatureCardToggles();bindHeroFeatureCardHighlights();fitHeroTitles();
})(getKinderwooLayoutScope('.zi-g-html'));

(() => {
  'use strict';
  const root = getKinderwooLayoutScope('#kinderwoo-z-sections, [data-kinderwoo-z-scope]');
  if (!root) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  root.querySelectorAll('[data-square-product-add], [data-square-product-quote]').forEach(button => {
    button.addEventListener('click', () => {
      const added = button.getAttribute('aria-pressed') !== 'true';
      const quote = button.hasAttribute('data-square-product-quote');
      const name = button.closest('article').querySelector('h2').textContent.trim();
      button.setAttribute('aria-pressed', String(added));
      button.setAttribute('aria-label', `${added ? 'Remove' : 'Add'} ${name} ${added ? 'from' : 'to'} ${quote ? 'quote' : 'cart'}`);
      const svg = button.querySelector('svg');
      if (quote) {
        svg.querySelector('path').setAttribute('d', added ? 'M4 9l5 5L20 3' : 'M0 6h24M0 12h24');
      } else {
        svg.toggleAttribute('hidden', added);
        button.querySelector('i').hidden = !added;
      }
    });
  });

  const categories = root.querySelector('#section-202bz');
  if (categories) {
    const rows = [...categories.querySelectorAll('.zi-d-featured-green-202b__products')].map(row => ({
      element: row,
      triggers: [...row.querySelectorAll('.zi-d-featured-green-202b__trigger')],
      panels: [...row.querySelectorAll('.zi-d-featured-green-202b__panel')]
    }));
    const activate = (rowIndex, cardIndex) => rows.forEach((row, index) => {
      row.element.classList.toggle('zi-d-is-row-active', index === rowIndex);
      row.triggers.forEach((trigger, position) => {
        const active = index === rowIndex && position === cardIndex;
        const panel = row.panels[position];
        trigger.setAttribute('aria-expanded', String(active));
        panel.classList.toggle('zi-d-is-active', active);
        panel.setAttribute('aria-hidden', String(!active));
        panel.inert = !active;
      });
    });
    rows.forEach((row, rowIndex) => {
      const size = () => row.element.style.setProperty('--featured-green-202b-panel-width', `${row.element.getBoundingClientRect().width / 4}px`);
      new ResizeObserver(size).observe(row.element);
      size();
      row.triggers.forEach((trigger, cardIndex) => {
        trigger.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') activate(rowIndex, cardIndex); });
        trigger.addEventListener('focus', () => activate(rowIndex, cardIndex));
        trigger.addEventListener('click', () => activate(rowIndex, cardIndex));
      });
    });
    activate(0, 0);
  }

  root.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const button = form.querySelector('[type="submit"]') || root.querySelector(`[form="${form.id}"]`);
      let status = form.querySelector('[role="status"]');
      if (!status) {
        status = document.createElement('p');
        status.className = 'kinderwoo-z-form-status';
        status.setAttribute('role', 'status');
        form.append(status);
      }
      status.textContent = 'Your details are ready. Contact hello@kinderwoo.com to discuss the right program for your family.';
      if (button) { button.textContent = 'Ready'; button.setAttribute('aria-label', 'Your program enquiry is ready'); }
    });
  });

  root.addEventListener('click', event => {
    const button = event.target.closest('button[data-button-href],button[data-href]');
    const selector = button?.dataset.buttonHref || button?.dataset.href;
    if (!selector?.startsWith('#')) return;
    const target = document.querySelector(selector);
    if (!target) return;
    target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
  });

  const media = [...root.querySelectorAll('.zi-g-nf-service-mosaic__image img')];
  const gymRoot = root.querySelector('.zi-g-body');
  const modal = document.createElement('div');
  modal.className = 'zi-g-media-modal';
  modal.id = 'z-media-viewer';
  modal.hidden = true;
  modal.innerHTML = `<button class="zi-g-media-modal__backdrop" type="button" tabindex="-1" data-z-close aria-label="Close media viewer"></button>
    <div class="zi-g-media-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="z-media-title" aria-describedby="z-media-copy">
    <button class="zi-g-media-modal__close" type="button" data-z-close aria-label="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
    <figure><img alt=""><figcaption><span>Kinderwoo</span><h2 id="z-media-title"></h2><p id="z-media-copy">Explore everyday learning, play, and care at Kinderwoo.</p></figcaption></figure>
    <div class="zi-g-media-modal__controls"><button type="button" data-z-direction="-1" aria-label="Previous image"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button><span data-z-count></span><button type="button" data-z-direction="1" aria-label="Next image"><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button></div></div>`;
  gymRoot.append(modal);
  const mediaTitles = ['Creative Discovery', 'Active Play', 'Outdoor Adventures', 'Quiet Moments'];
  let mediaIndex = 0, mediaTrigger, previousOverflow;
  const renderMedia = () => {
    const photo = media[mediaIndex];
    const image = modal.querySelector('figure img');
    image.src = photo.src;
    image.alt = photo.alt;
    modal.querySelector('h2').textContent = mediaTitles[mediaIndex];
    modal.querySelector('[data-z-count]').textContent = `${mediaIndex + 1} / ${media.length}`;
  };
  const closeMedia = () => {
    modal.hidden = true;
    document.body.style.overflow = previousOverflow;
    mediaTrigger?.focus({ preventScroll: true });
  };
  const openMedia = (index = 0, trigger) => {
    mediaIndex = index;
    mediaTrigger = trigger;
    previousOverflow = document.body.style.overflow;
    renderMedia();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.zi-g-media-modal__close').focus();
  };
  modal.querySelectorAll('[data-z-close]').forEach(button => button.addEventListener('click', closeMedia));
  modal.querySelectorAll('[data-z-direction]').forEach(button => button.addEventListener('click', () => {
    mediaIndex = (mediaIndex + Number(button.dataset.zDirection) + media.length) % media.length;
    renderMedia();
  }));
  document.addEventListener('keydown', event => {
    if (modal.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); closeMedia(); }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      mediaIndex = (mediaIndex + (event.key === 'ArrowRight' ? 1 : -1) + media.length) % media.length;
      renderMedia();
    }
    if (event.key === 'Tab') {
      const buttons = [...modal.querySelectorAll('.zi-g-media-modal__dialog button')];
      if (event.shiftKey && document.activeElement === buttons[0]) { event.preventDefault(); buttons.at(-1).focus(); }
      else if (!event.shiftKey && document.activeElement === buttons.at(-1)) { event.preventDefault(); buttons[0].focus(); }
    }
  });
  media.forEach((image, index) => {
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', 'Open Kinderwoo activity gallery');
    image.addEventListener('click', () => openMedia(index, image));
    image.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      openMedia(index, image);
    });
  });
  const watch = root.querySelector('.zi-g-hero-video-cta');
  if (watch) {
    watch.setAttribute('aria-label', 'Open Kinderwoo learning gallery');
    watch.querySelector('.zi-g-hero-video-cta__label').innerHTML = 'Discover &amp;<br>Explore Learning';
    watch.addEventListener('click', () => openMedia(0, watch));
  }

  const hero = root.querySelector('#section-H2z');
  const heroNav = hero?.querySelector('.zi-g-hero-nav');
  if (heroNav) {
    const sticky = document.createElement('header');
    sticky.className = 'zi-g-scroll-topbar';
    sticky.setAttribute('aria-label', 'Learning program navigation');
    const navClone = heroNav.cloneNode(true);
    navClone.querySelectorAll('[id]').forEach(element => { element.id += '-sticky'; });
    navClone.querySelectorAll('[aria-controls]').forEach(element => element.setAttribute('aria-controls', element.getAttribute('aria-controls') + '-sticky'));
    navClone.querySelectorAll('[data-bs-target]').forEach(element => element.dataset.bsTarget += '-sticky');
    sticky.append(navClone);
    gymRoot.prepend(sticky);
    let previousY = scrollY;
    window.addEventListener('scroll', () => {
      const bounds = hero.getBoundingClientRect();
      const groupBounds = gymRoot.getBoundingClientRect();
      sticky.classList.toggle('zi-g-is-visible', bounds.top < -Math.max(220, bounds.height * .65) && groupBounds.bottom > 0 && scrollY < previousY);
      previousY = scrollY;
    }, { passive: true });
  }

  let queue = Promise.resolve();
  const write = value => {
    queue = queue.catch(() => {}).then(async () => {
      if (navigator.clipboard && window.isSecureContext) {
        try { await navigator.clipboard.writeText(value); return; } catch (_) {}
      }
      const helper = document.createElement('textarea');
      helper.value = value;
      helper.readOnly = true;
      helper.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.append(helper);
      helper.select();
      try { if (!document.execCommand('copy')) throw Error('Clipboard write failed'); }
      finally { helper.remove(); }
    });
    return queue;
  };
  const originalMulti = [...document.querySelectorAll('.reference-control--multi')].find(button => !root.contains(button));
  const selection = window.kinderwooReferenceSelection || (window.kinderwooReferenceSelection = []);
  for (const entry of kinderwooZControls) {
    const section = root.querySelector(`[data-reference-section="${entry.code}"]`);
    if (!section) continue;
    const controls = document.createElement('nav');
    controls.className = 'reference-controls';
    controls.setAttribute('aria-label', `Section ${entry.code} tools`);
    for (const tool of entry.tools) {
      const link = document.createElement('a');
      link.className = `reference-control reference-control--${tool.label === 'C' ? 'crop' : 'original'}`;
      link.href = tool.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = tool.label;
      link.setAttribute('aria-label', `Open ${tool.label === 'C' ? 'cropped' : 'original'} image for section ${entry.code}`);
      controls.append(link);
    }
    const number = document.createElement('button');
    number.type = 'button';
    number.className = 'reference-control reference-control--number';
    number.textContent = entry.code;
    number.setAttribute('aria-label', `Copy section code ${entry.code}`);
    let acknowledgement;
    number.addEventListener('click', async () => {
      const active = controls.querySelector('.reference-control--multi').getAttribute('aria-pressed') === 'true';
      if (active && !selection.includes(entry.code)) selection.push(entry.code);
      const value = active ? selection.join(',') : entry.code;
      try { await write(value); } catch (_) { number.title = 'Copy failed. Please allow clipboard writing and try again.'; return; }
      clearTimeout(acknowledgement);
      number.textContent = '✓';
      number.classList.add('is-copied');
      number.title = `Copied ${value}`;
      acknowledgement = setTimeout(() => { number.textContent = entry.code; number.classList.remove('is-copied'); }, 1100);
    });
    const multi = document.createElement('button');
    multi.type = 'button';
    multi.className = 'reference-control reference-control--multi';
    multi.textContent = 'C+';
    multi.setAttribute('aria-label', 'Toggle multi-copy for section codes');
    multi.setAttribute('aria-pressed', originalMulti?.getAttribute('aria-pressed') || 'false');
    multi.classList.toggle('is-active', multi.getAttribute('aria-pressed') === 'true');
    multi.addEventListener('click', () => {
      if (originalMulti) { originalMulti.click(); return; }
      const active = multi.getAttribute('aria-pressed') !== 'true';
      if (active) selection.length = 0;
      document.querySelectorAll('.reference-control--multi').forEach(button => {
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    });
    controls.append(number, multi);
    if (entry.equivalence) {
      const group = document.createElement('span');
      group.className = 'reference-control reference-control--group';
      group.textContent = entry.equivalence;
      group.setAttribute('aria-label', `Similarity group ${entry.equivalence}`);
      controls.append(group);
    }
    section.append(controls);
  }
})();
