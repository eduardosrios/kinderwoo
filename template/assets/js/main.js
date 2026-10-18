(function ($) {
  "use strict";

  const cleanMojibake = function (value) {
    return value
      .replaceAll("â€™", "’")
      .replaceAll("â€œ", "“")
      .replaceAll("â€", "”")
      .replaceAll("â€”", "—")
      .replaceAll("Â©", "©")
      .replaceAll("Â·", "·");
  };
  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let textNode = textWalker.nextNode();
  while (textNode) {
    if (!textNode.parentElement.closest("script, style")) textNode.nodeValue = cleanMojibake(textNode.nodeValue);
    textNode = textWalker.nextNode();
  }

  document.querySelectorAll('input:not([type="hidden"]), select, textarea').forEach(function (control) {
    const associatedLabel = control.id ? document.querySelector(`label[for="${CSS.escape(control.id)}"]`) : null;
    const hasName = control.getAttribute("aria-label") || control.getAttribute("aria-labelledby") || associatedLabel || control.closest("label");
    if (hasName) return;
    const rawName = control.getAttribute("placeholder") || control.getAttribute("name") || control.getAttribute("type") || "form field";
    const readableName = rawName.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[-_]+/g, " ").replace(/\b\w/g, function (letter) { return letter.toUpperCase(); });
    control.setAttribute("aria-label", readableName);
  });

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      const activeHeader = document.querySelector(".site-header");
      if (activeHeader) activeHeader.classList.toggle("is-menu-open", open);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        const activeHeader = document.querySelector(".site-header");
        if (activeHeader) activeHeader.classList.remove("is-menu-open");
      });
    });
  }

  const header = document.querySelector(".site-header");
  const submenuItems = document.querySelectorAll(".primary-nav__item.has-submenu");
  const closeSubmenus = function () {
    submenuItems.forEach(function (item) {
      item.classList.remove("is-submenu-open");
      const trigger = item.querySelector(".submenu-toggle");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    });
  };
  submenuItems.forEach(function (item) {
    const trigger = item.querySelector(".submenu-toggle");
    if (!trigger) return;
    trigger.addEventListener("click", function () {
      const open = item.classList.toggle("is-submenu-open");
      trigger.setAttribute("aria-expanded", String(open));
    });
  });
  if (nav) {
    nav.querySelectorAll("a").forEach(function (link) { link.addEventListener("click", closeSubmenus); });
    nav.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeSubmenus();
    });
  }

  if (header) {
    let previousScrollY = window.scrollY;
    window.addEventListener("scroll", function () {
      const currentScrollY = window.scrollY;
      const scrollingUp = currentScrollY < previousScrollY;
      header.classList.toggle("is-sticky-visible", currentScrollY > 140 && scrollingUp);
      previousScrollY = currentScrollY;
    }, { passive: true });
  }

  document.querySelectorAll("select").forEach(function (select) {
    if (select.parentElement && select.parentElement.classList.contains("select-enhancement")) return;
    const wrapper = document.createElement("span");
    wrapper.className = "select-enhancement";
    select.parentNode.insertBefore(wrapper, select);
    wrapper.appendChild(select);
  });

  document.querySelectorAll("a[href], button, input[type='submit'], input[type='reset'], input[type='button']").forEach(function (control) {
    if (control.closest(".reference-controls, .fidelity-section") || control.querySelector("img")) return;
    control.classList.add("interactive-target");
    if (control.tagName === "A" && window.getComputedStyle(control).display === "inline") control.classList.add("interactive-target--inline");
  });

  document.querySelectorAll(".contact-note__form, .footer-section-2__form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      let status = form.querySelector(".form-status");
      if (!status) {
        status = document.createElement("p");
        status.className = "form-status";
        status.setAttribute("role", "status");
        form.append(status);
      }
      status.textContent = form.classList.contains("footer-section-2__form") ? "You are on the Kinderwoo updates list." : "Thank you — a Kinderwoo guide will be in touch soon.";
      form.reset();
    });
  });

  $(document).on("click", "a[href^='#']", function (event) {
    const target = document.querySelector(this.getAttribute("href")) || document.querySelector(".hero-section-2");
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  const testimonialTrack = document.querySelector(".village-testimonials__track");
  const testimonialButtons = document.querySelectorAll("[data-testimonial-direction]");

  if (testimonialTrack && testimonialButtons.length) {
    let activeTestimonial = 0;
    const testimonialCards = Array.from(testimonialTrack.children);

    function updateTestimonialPosition() {
      const card = testimonialCards[activeTestimonial];
      testimonialTrack.style.transform = `translateX(-${card.offsetLeft}px)`;
    }

    testimonialButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const direction = button.dataset.testimonialDirection === "next" ? 1 : -1;
        activeTestimonial = (activeTestimonial + direction + testimonialCards.length) % testimonialCards.length;
        updateTestimonialPosition();
      });
    });

    window.addEventListener("resize", updateTestimonialPosition);
  }

  const familyStories = [
    {
      quote: "“Kinderwoo is a little oasis for Aarav to flourish, discover new interests, and grow with confidence. He has made wonderful friends, and we are so grateful for the care our family receives.”",
      name: "Kavita Meena"
    },
    {
      quote: "“Our daughter comes home excited to share what she explored. The teachers notice the little things and make every day feel meaningful.”",
      name: "Maya Johnson"
    },
    {
      quote: "“Kinderwoo gave our son the gentle start we hoped for. He feels known, supported, and wonderfully ready for his next adventure.”",
      name: "Daniel Ortiz"
    },
    {
      quote: "“We love the balance of play, care, and thoughtful learning. It feels like a true extension of our family.”",
      name: "Lina Park"
    },
    {
      quote: "“The warmth in every classroom is unmistakable. Our child has grown in confidence, curiosity, and kindness.”",
      name: "Elena Brooks"
    },
    {
      quote: "“Kinderwoo makes communication easy and welcoming. We always know our child is spending the day in caring hands.”",
      name: "Jordan Lee"
    },
    {
      quote: "“It is a joyful place where our little one can be exactly who they are while discovering so much more.”",
      name: "Priya Shah"
    },
    {
      quote: "“From the first visit, Kinderwoo felt calm, creative, and full of possibility. We could not be happier.”",
      name: "Morgan Reed"
    },
    {
      quote: "Our child feels welcome every morning. The kindness, playful learning, and thoughtful updates mean so much to our family.",
      name: "Avery Miller"
    }
  ];
  const storyQuote = document.querySelector("#family-story-quote");
  const storyName = document.querySelector("#family-story-name");
  const storyDots = Array.from(document.querySelectorAll("[data-story-index]"));
  const storyButtons = document.querySelectorAll("[data-story-direction]");

  if (storyQuote && storyName && storyDots.length) {
    const initialDot = storyDots.find(function (dot) { return dot.classList.contains("is-active"); });
    let activeStory = initialDot ? Number(initialDot.dataset.storyIndex) : 0;
    familyStories[activeStory] = { quote: storyQuote.textContent, name: storyName.textContent };

    function showStory(index) {
      activeStory = (index + familyStories.length) % familyStories.length;
      storyQuote.textContent = cleanMojibake(familyStories[activeStory].quote);
      storyName.textContent = familyStories[activeStory].name;
      storyDots.forEach(function (dot, dotIndex) {
        const selected = dotIndex === activeStory;
        dot.classList.toggle("is-active", selected);
        dot.setAttribute("aria-pressed", String(selected));
      });
    }

    storyDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        showStory(Number(dot.dataset.storyIndex));
      });
    });

    storyButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        showStory(activeStory + (button.dataset.storyDirection === "next" ? 1 : -1));
      });
    });
  }

  const parentStories = [
    { quote: "“Kinderwoo has been a beautiful place for our daughter to grow. She feels confident, creative, and always excited for the next school day.”", name: "Asha Patel", role: "Parent of Maya, Pre-K" },
    { quote: "“The balance of play, care, and learning feels so thoughtful. Our son comes home with stories, questions, and a big smile.”", name: "Owen Brooks", role: "Parent of Theo, Preschool" },
    { quote: "“The teachers know our child so well. We have seen such a wonderful change in her confidence and kindness.”", name: "Nina Alvarez", role: "Parent of Sofia, Kindergarten" }
  ];
  const parentQuote = document.querySelector("#parent-spotlight-quote");
  const parentName = document.querySelector("#parent-spotlight-name");
  const parentRole = document.querySelector("#parent-spotlight-role");
  const parentDots = Array.from(document.querySelectorAll("[data-parent-story]"));

  if (parentQuote && parentName && parentRole && parentDots.length) {
    parentDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        const story = parentStories[Number(dot.dataset.parentStory)];
        parentQuote.textContent = cleanMojibake(story.quote);
        parentName.textContent = story.name;
        parentRole.textContent = story.role;
        parentDots.forEach(function (candidate) {
          const selected = candidate === dot;
          candidate.classList.toggle("is-active", selected);
          candidate.setAttribute("aria-pressed", String(selected));
        });
      });
    });
  }

  /* Legacy nested handlers are superseded by the stage-five initializers below.
  const contactForm = document.querySelector(".colourful-paths__form");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const status = contactForm.querySelector(".colourful-paths__success");
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
}

const enquiryForm = document.querySelector(".counselling-enquiry__form");
if (enquiryForm) {
  enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const status = enquiryForm.querySelector(".counselling-enquiry__success");
    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();
      return;
    }
    status.textContent = "Thank you — a Kinderwoo team member will be in touch soon.";
    enquiryForm.reset();
  });
}

const galleryFilters = document.querySelectorAll("[data-gallery-filter]");
const galleryItems = document.querySelectorAll("[data-gallery-item]");
galleryFilters.forEach(function (button) {
  button.addEventListener("click", function () {
    const filter = button.dataset.galleryFilter;
    galleryFilters.forEach(function (item) { item.classList.toggle("is-active", item === button); });
    galleryItems.forEach(function (item) {
      item.hidden = filter !== "all" && item.dataset.galleryItem !== filter;
    });
  });
});
      status.textContent = "Thank you — we will be in touch soon.";
      contactForm.reset();
    });
  }
  */
  // Stage 05 upgrades initialize every interaction on first page load.
  // every interactive element initializes on first page load.
  const stageFiveGalleryFilters = document.querySelectorAll("[data-gallery-filter]");
  const stageFiveGalleryItems = document.querySelectorAll("[data-gallery-item]");
  stageFiveGalleryFilters.forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
    button.addEventListener("click", function () {
      const filter = button.dataset.galleryFilter;
      stageFiveGalleryFilters.forEach(function (candidate) {
        const selected = candidate === button;
        candidate.classList.toggle("is-active", selected);
        candidate.setAttribute("aria-pressed", String(selected));
      });
      stageFiveGalleryItems.forEach(function (item) {
        item.hidden = filter !== "all" && item.dataset.galleryItem !== filter;
      });
    });
  });

  const stageFiveContact = document.querySelector(".colourful-paths__form");
  if (stageFiveContact) {
    stageFiveContact.addEventListener("submit", function (event) {
      event.preventDefault();
      const status = stageFiveContact.querySelector(".colourful-paths__success");
      if (!stageFiveContact.checkValidity()) {
        stageFiveContact.reportValidity();
        return;
      }
      status.textContent = "Thank you — we will be in touch soon.";
      stageFiveContact.reset();
    });
  }

  const stageFiveEnquiry = document.querySelector(".counselling-enquiry__form");
  if (stageFiveEnquiry) {
    stageFiveEnquiry.addEventListener("submit", function (event) {
      event.preventDefault();
      const status = stageFiveEnquiry.querySelector(".counselling-enquiry__success");
      if (!stageFiveEnquiry.checkValidity()) {
        stageFiveEnquiry.reportValidity();
        return;
      }
      status.textContent = "Thank you — a Kinderwoo team member will be in touch soon.";
      stageFiveEnquiry.reset();
    });
  }

  const stageFiveLightbox = document.createElement("dialog");
  stageFiveLightbox.className = "kinderwoo-lightbox";
  stageFiveLightbox.setAttribute("aria-labelledby", "kinderwoo-lightbox-title");
  stageFiveLightbox.innerHTML = '<button class="kinderwoo-lightbox__close" type="button" aria-label="Close preview"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button><div class="kinderwoo-lightbox__content"><img class="kinderwoo-lightbox__image" alt=""><div><p class="kinderwoo-lightbox__eyebrow">Kinderwoo moment</p><h2 id="kinderwoo-lightbox-title">A closer look at the day</h2><p class="kinderwoo-lightbox__copy">A small moment of curiosity, connection, and confident learning.</p></div></div>';
  document.body.append(stageFiveLightbox);
  const stageFiveImage = stageFiveLightbox.querySelector(".kinderwoo-lightbox__image");
  const stageFiveTitle = stageFiveLightbox.querySelector("#kinderwoo-lightbox-title");
  const stageFiveCopy = stageFiveLightbox.querySelector(".kinderwoo-lightbox__copy");
  const closeStageFiveLightbox = function () { if (stageFiveLightbox.open) stageFiveLightbox.close(); };
  stageFiveLightbox.querySelector(".kinderwoo-lightbox__close").addEventListener("click", closeStageFiveLightbox);
  stageFiveLightbox.addEventListener("click", function (event) { if (event.target === stageFiveLightbox) closeStageFiveLightbox(); });
  const openStageFiveLightbox = function (image, title, description) {
    stageFiveImage.src = image.currentSrc || image.src;
    stageFiveImage.alt = image.alt;
    stageFiveTitle.textContent = title;
    stageFiveCopy.textContent = description;
    stageFiveLightbox.showModal();
  };
  stageFiveGalleryItems.forEach(function (image) {
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-haspopup", "dialog");
    image.addEventListener("click", function () { openStageFiveLightbox(image, "A closer look at Kinderwoo", image.alt); });
    image.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openStageFiveLightbox(image, "A closer look at Kinderwoo", image.alt);
      }
    });
  });
  document.querySelectorAll(".family-stories__video").forEach(function (story) {
    story.addEventListener("click", function (event) {
      event.preventDefault();
      const image = story.querySelector("img");
      if (image) openStageFiveLightbox(image, "A Kinderwoo family story", "A family moment from our joyful, play-led day.");
    });
  });

  const stageFiveCountdown = document.querySelector(".school-countdown__timer");
  if (stageFiveCountdown) {
    const parts = Array.from(stageFiveCountdown.querySelectorAll("strong"));
    const eventDate = stageFiveCountdown.closest(".school-countdown").querySelector("time[datetime]");
    const countdownDate = eventDate ? `${eventDate.dateTime}T09:00:00` : "2026-12-12T09:00:00";
    const updateCountdown = function () {
      let remaining = Math.max(0, new Date(countdownDate).getTime() - Date.now());
      const units = [86400000, 3600000, 60000, 1000];
      parts.forEach(function (part, index) {
        const value = Math.floor(remaining / units[index]);
        part.textContent = String(index === 0 ? value : value % (index === 1 ? 24 : 60)).padStart(2, "0");
      });
    };
    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  const rotateChildren = function (container, direction) {
    if (!container || container.children.length < 2) return;
    if (direction === "next") container.append(container.firstElementChild);
    else container.prepend(container.lastElementChild);
  };
  const wireRotator = function (root, items, buttons) {
    const container = document.querySelector(root);
    const controls = document.querySelectorAll(buttons);
    controls.forEach(function (button, index) {
      button.addEventListener("click", function () {
        rotateChildren(container, index === 0 ? "previous" : "next");
      });
    });
  };
  wireRotator(".party-moments__services", ".party-moments__services article", ".party-moments__actions button");
  wireRotator(".party-moments__gallery>div", ".party-moments__gallery img", ".party-moments__gallery nav button");
  wireRotator(".trainer-circle__carousel>div", ".trainer-circle__carousel article", ".trainer-circle__carousel>button");
  wireRotator(".story-testimonials__grid", ".story-testimonial", ".story-testimonials__nav");

  const parentVoice = document.querySelector(".parent-voice__story");
  if (parentVoice) {
    const parentVoiceStories = [
      { quote: "Kinderwoo has made our family routine feel calmer and more connected. The teachers share the right moments, answer questions kindly, and help our child feel excited to learn every day.", name: "Amelia, Kinderwoo parent" },
      { quote: "We appreciate how the team makes every handoff feel personal, clear, and full of care. Our child cannot wait to tell us about the day.", name: "Noah, Kinderwoo parent" },
      { quote: "The mix of play, patient guidance, and family updates gives us real confidence in every school day.", name: "Sofia, Kinderwoo parent" }
    ];
    const quote = parentVoice.querySelector("blockquote");
    const caption = parentVoice.querySelector("figcaption");
    const indicators = Array.from(parentVoice.querySelectorAll(".parent-voice__controls span i"));
    let currentParentVoice = 0;
    const showParentVoice = function (index) {
      currentParentVoice = (index + parentVoiceStories.length) % parentVoiceStories.length;
      quote.textContent = `“${parentVoiceStories[currentParentVoice].quote}”`;
      caption.textContent = parentVoiceStories[currentParentVoice].name;
      indicators.forEach(function (indicator, indicatorIndex) {
        indicator.classList.toggle("is-active", indicatorIndex === currentParentVoice);
      });
    };
    parentVoice.querySelectorAll(".parent-voice__controls button").forEach(function (button, index) {
      button.addEventListener("click", function () { showParentVoice(currentParentVoice + (index === 0 ? -1 : 1)); });
    });
  }

  // Register shared surfaces without overriding sections with their own layout.
  document.querySelectorAll("body > main > section:not(.fidelity-section), body > footer:not(.fidelity-section)").forEach(function (surface) {
    surface.classList.add("container-fluid", "row", "col-12", "kinderwoo-bootstrap-surface");
  });
})(jQuery);
