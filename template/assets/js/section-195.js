(() => {
  const section = document.querySelector('.editorial-testimonial-195');
  if (!section) return;

  const left = section.querySelector('.editorial-testimonial-195__side--left > .bootstrap-column-content');
  const right = section.querySelector('.editorial-testimonial-195__side--right > .bootstrap-column-content');
  const peopleContainer = section.querySelector('.editorial-testimonial-195__people');
  const center = section.querySelector('.editorial-testimonial-195__center > .bootstrap-column-content');
  const rating = left?.querySelector('.editorial-testimonial-195__rating');
  const mobileRating = center?.querySelector('.editorial-testimonial-195__rating--mobile');
  const quote = center?.querySelector('blockquote');
  const counter = section.querySelector('.editorial-testimonial-195__counter');
  const familyPhoto = section.querySelector('.editorial-testimonial-195__family-frame');
  const familyImage = familyPhoto?.querySelector('.parent-feature__portrait > img');
  const identities = [left?.querySelector('.editorial-testimonial-195__identity'), ...peopleContainer?.querySelectorAll('.editorial-testimonial-195__identity') || []];
  if (!left || !right || !center || !rating || !mobileRating || !quote || !counter || identities.length !== 5 || identities.some(node => !node)) return;

  const testimonials = [
    {
      name: 'Ana J.',
      rating: '4.9',
      photo: 'assets/images/family-testimonial.webp',
      photoAlt: 'A family sharing a happy moment at Kinderwoo',
      quote: "Our child feels happy, supported, and eager to learn thanks to Kinderwoo's caring teachers and playful daily activities."
    },
    {
      name: 'Alexa P.',
      rating: '4.5',
      photo: 'assets/images/hero-child-1.jpg',
      photoAlt: 'A child discovering a favorite storybook',
      quote: 'Our mornings feel calmer now. The warm welcome and familiar routines help our child settle in and enjoy each day.'
    },
    {
      name: 'Mina K.',
      rating: '4.7',
      photo: 'assets/images/hero-child-2.jpg',
      photoAlt: 'A child enjoying colorful creative play',
      photoPosition: '50% 40%',
      quote: 'We found a preschool that understands our child. Through stories, art, and play, their confidence grows every week.'
    },
    {
      name: 'Sofia L.',
      rating: '4.8',
      photo: 'assets/images/hero-child-3.jpg',
      photoAlt: 'A smiling child exploring the world with curiosity',
      photoPosition: '50% 40%',
      quote: 'Our child comes home full of stories and new ideas. We love seeing friendships and curiosity grow at Kinderwoo.'
    },
    {
      name: 'Nora T.',
      rating: '5.0',
      photo: 'assets/images/study-child.webp',
      photoAlt: 'A child learning through a quiet drawing activity',
      quote: 'Kinderwoo keeps us connected with thoughtful updates. We feel reassured knowing our child is learning in caring hands.'
    }
  ].map((person, index) => ({ ...person, node: identities[index] }));

  testimonials.forEach(person => {
    if (person.node.querySelector('.editorial-testimonial-195__person-rating')) return;
    const badge = document.createElement('span');
    badge.className = 'editorial-testimonial-195__person-rating';
    badge.setAttribute('role', 'img');
    badge.setAttribute('aria-label', `Rated ${person.rating} out of 5`);
    badge.textContent = person.rating;
    person.node.append(badge);
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrowScreen = window.matchMedia('(max-width: 850px)');
  let current = 0;
  let busy = false;

  const photoLoads = new Map();
  function preparePhoto(person) {
    if (!familyImage || !window.matchMedia('(min-width: 992px)').matches) return Promise.resolve(null);
    if (!photoLoads.has(person.photo)) {
      const image = new Image();
      image.src = person.photo;
      photoLoads.set(person.photo, image.decode().then(() => image, () => null));
    }
    return photoLoads.get(person.photo);
  }

  function setPhoto(person, image) {
    familyImage.src = image.src;
    familyImage.alt = person.photoAlt;
    familyImage.style.objectPosition = person.photoPosition || '50% 50%';
  }

  async function replacePhoto(person, image) {
    if (!familyImage || !image) return;
    if (reducedMotion.matches) {
      setPhoto(person, image);
      return;
    }
    const previous = familyImage.cloneNode();
    previous.alt = '';
    previous.setAttribute('aria-hidden', 'true');
    Object.assign(previous.style, { position: 'absolute', inset: '0', height: '100%', pointerEvents: 'none' });
    familyImage.after(previous);
    setPhoto(person, image);
    const portrait = familyImage.parentElement;
    const animations = [
      previous.animate([
        { opacity: 1, transform: 'translateX(0) scale(1)' },
        { opacity: 0, transform: 'translateX(-12px) scale(.97)' }
      ], { delay: 300, duration: 360, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }),
      familyImage.animate([
        { clipPath: 'inset(0 100% 0 0 round 18px)', transform: 'scale(1.07)' },
        { clipPath: 'inset(0 0 0 0 round 18px)', transform: 'scale(1)' }
      ], { delay: 300, duration: 480, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }),
      portrait.animate([
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(-1.2deg)', offset: .4 },
        { transform: 'rotate(0deg)' }
      ], { duration: 780, easing: 'ease-in-out' }),
      familyPhoto.animate([
        { opacity: 1 }, { opacity: .72, offset: .4 }, { opacity: 1 }
      ], { duration: 780, easing: 'ease-in-out' })
    ];
    try {
      await Promise.all(animations.map(animation => animation.finished));
    } finally {
      animations.forEach(animation => animation.cancel());
      previous.remove();
    }
  }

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
    const quoteMark = quote.querySelector('.editorial-testimonial-195__quote-mark');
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
    active.node.classList.remove('is-queued');
    active.node.removeAttribute('aria-hidden');
    active.node.removeAttribute('role');
    active.node.removeAttribute('tabindex');
    active.node.removeAttribute('aria-label');
    following.forEach(person => {
      person.node.classList.remove('is-queued');
      person.node.removeAttribute('aria-hidden');
      person.node.setAttribute('role', 'button');
      person.node.setAttribute('tabindex', '0');
      person.node.setAttribute('aria-label', `Show testimonial from ${person.name}`);
    });
    queued.forEach(person => {
      person.node.classList.add('is-queued');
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
      animation.id = 'dermwoo-195-star-spin';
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
      if (node.classList.contains('is-queued')) return null;
      if (previousQueued.get(node) && person !== incoming) {
        return node.animate([
          { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(.9)` },
          { opacity: 1, transform: 'translate(0, 0) scale(1)' }
        ], { duration: 180, delay: 350, easing: 'ease-out', fill: 'both' });
      }
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return null;
      if (person === incoming) {
        const flight = node.cloneNode(true);
        flight.classList.remove('is-queued');
        flight.removeAttribute('aria-hidden');
        flight.querySelector('.editorial-testimonial-195__person-rating')?.remove();
        flight.classList.add('is-flying-active');
        Object.assign(flight.style, {
          position: 'fixed', left: `${from.left}px`, top: `${from.top}px`,
          width: `${from.width}px`, height: `${from.height}px`, margin: '0',
          zIndex: '10000', pointerEvents: 'none', border: '0', background: '#012A8C'
        });
        matchFlightTypography(flight, left.querySelector('.editorial-testimonial-195__identity'));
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
    hold.classList.add('is-flying-active');
    hold.querySelector('.editorial-testimonial-195__person-rating')?.remove();
    Object.assign(hold.style, {
      position: 'fixed', left: `${rect.left}px`, top: `${rect.top}px`,
      width: `${rect.width}px`, height: `${rect.height}px`, margin: '0',
      zIndex: '10000', pointerEvents: 'none', border: '0', background: '#012A8C'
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
      const incomingPhoto = await preparePhoto(incoming);
      const previousRects = new Map(testimonials.map(person => [person.node, person.node.getBoundingClientRect()]));
      const previousQueued = new Map(testimonials.map(person => [person.node, person.node.classList.contains('is-queued')]));
      if (showOutgoingOnRight) {
        flights.push(holdOutgoing(outgoing.node, previousRects.get(outgoing.node)));
        outgoing.node.style.opacity = '0';
      }
      updatePeople(index);
      current = index;
      if (!animate) {
        updateContent(incoming);
        updateCounter(index);
        if (incomingPhoto) setPhoto(incoming, incomingPhoto);
        return;
      }

      updateRating(mobileRating, incoming.rating);
      const moving = moveCircles(previousRects, previousQueued, outgoing, incoming, direction, travelDuration);
      flights.push(...moving.flights);
      const transitions = [
        replacePhoto(incoming, incomingPhoto),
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
        person.node.classList.remove('is-flying-active');
        person.node.querySelector('strong').style.removeProperty('color');
        person.node.getAnimations().filter(animation => animation.id !== 'dermwoo-195-star-spin').forEach(animation => animation.cancel());
      });
      content.forEach(node => {
        node.style.opacity = '';
        node.getAnimations().forEach(animation => animation.cancel());
      });
      busy = false;
    }
  }

  peopleContainer.addEventListener('click', event => {
    const node = event.target.closest('.editorial-testimonial-195__identity');
    const index = testimonials.findIndex(person => person.node === node);
    if (index >= 0) show(index, 'next');
  });
  peopleContainer.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const node = event.target.closest('.editorial-testimonial-195__identity');
    const index = testimonials.findIndex(person => person.node === node);
    if (index < 0) return;
    event.preventDefault();
    show(index, 'next');
  });

  quote.setAttribute('aria-live', 'polite');
  updatePeople(0);
  updateCounter(0);

  if (familyPhoto && window.matchMedia('(min-width: 992px)').matches) {
    familyImage.alt = testimonials[0].photoAlt;
    section.querySelector('.editorial-testimonial-195__side--right').append(counter);
    const stage = section.querySelector('.editorial-testimonial-195__stage');
    const comment = section.querySelector('.editorial-testimonial-195__comment');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let photoX = 0;
    let targetX = 0;
    let travel = 0;
    let motionFrame = 0;
    let previousTime = 0;
    let motionStart = 0;
    let velocity = 0;
    let visible = false;
    const paintPhoto = () => familyPhoto.style.setProperty('--testimonial-photo-x', photoX + 'px');
    const stopPhoto = () => {
      cancelAnimationFrame(motionFrame);
      motionFrame = 0;
      previousTime = 0;
      motionStart = 0;
      velocity = 0;
    };
    const movePhoto = time => {
      if (time < motionStart) {
        motionFrame = requestAnimationFrame(movePhoto);
        return;
      }
      const elapsed = (previousTime ? Math.min(time - previousTime, 64) : 16) / 1000;
      previousTime = time;
      // A critically damped spring builds speed gradually, then eases into its target.
      const frequency = 7;
      const offset = photoX - targetX;
      const impulse = velocity + frequency * offset;
      const decay = Math.exp(-frequency * elapsed);
      const nextX = targetX + (offset + impulse * elapsed) * decay;
      velocity = (velocity - frequency * impulse * elapsed) * decay;
      photoX = Math.max(-travel / 2, Math.min(travel / 2, nextX));
      if (photoX !== nextX) velocity = 0;
      if (Math.abs(targetX - photoX) < 0.1 && Math.abs(velocity) < 0.5) photoX = targetX;
      paintPhoto();
      if (photoX === targetX && Math.abs(velocity) < 0.5) stopPhoto();
      else motionFrame = requestAnimationFrame(movePhoto);
    };
    const startPhoto = () => {
      if (reducedMotion.matches) {
        stopPhoto();
        photoX = targetX;
        paintPhoto();
      } else if (!motionFrame) {
        motionStart = performance.now() + 90;
        motionFrame = requestAnimationFrame(movePhoto);
      }
    };
    const centerPhoto = () => {
      targetX = 0;
      if (visible) startPhoto();
      else {
        stopPhoto();
        photoX = 0;
        paintPhoto();
      }
    };
    stage.addEventListener('pointermove', event => {
      if (!visible || !finePointer.matches || event.pointerType !== 'mouse') return;
      const bounds = stage.getBoundingClientRect();
      if (event.clientY < bounds.top || event.clientY > bounds.bottom) {
        centerPhoto();
        return;
      }
      const progress = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      targetX = (0.5 - progress) * travel;
      startPhoto();
    }, { passive: true });
    stage.addEventListener('pointerleave', centerPhoto);
    const visibilityObserver = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) testimonials.forEach(preparePhoto);
      if (!visible) centerPhoto();
    });
    visibilityObserver.observe(section);
    const keepPhotoClear = () => {
      travel = Math.max(0, comment.getBoundingClientRect().width - familyPhoto.getBoundingClientRect().width);
      photoX = Math.max(-travel / 2, Math.min(photoX, travel / 2));
      targetX = Math.max(-travel / 2, Math.min(targetX, travel / 2));
      paintPhoto();
      const overflow = Math.max(0, familyPhoto.getBoundingClientRect().bottom - stage.getBoundingClientRect().bottom);
      section.style.setProperty('--testimonial-photo-overflow', Math.ceil(overflow) + 'px');
    };
    const photoObserver = new ResizeObserver(keepPhotoClear);
    [familyPhoto, comment, stage].forEach(node => photoObserver.observe(node));
    keepPhotoClear();
  }
})();
