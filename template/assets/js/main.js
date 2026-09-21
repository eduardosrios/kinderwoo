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
    if (control.closest(".reference-controls") || control.querySelector("img")) return;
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
    }
  ];
  const storyQuote = document.querySelector("#family-story-quote");
  const storyName = document.querySelector("#family-story-name");
  const storyDots = Array.from(document.querySelectorAll("[data-story-index]"));
  const storyButtons = document.querySelectorAll("[data-story-direction]");

  if (storyQuote && storyName && storyDots.length) {
    let activeStory = 0;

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
  // Retain full-width surfaces while registering every section in the shared
  // Bootstrap layout system used by the template.
  document.querySelectorAll("body > main > section, body > footer").forEach(function (surface) {
    surface.classList.add("container-fluid", "row", "col-12", "kinderwoo-bootstrap-surface");
  });
})(jQuery);
