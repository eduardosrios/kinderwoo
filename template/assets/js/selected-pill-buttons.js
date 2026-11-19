/* Only the horizontal calls to action selected for the pill-button treatment. */
(() => {
  'use strict';
  const selections = {
    H1: ['Schedule a Tour', 'Explore Our Programs'],
    191: ['Book A Sitter'],
    11: ['View All'],
    83: ['View All Programs'],
    119: ['Our Classes', 'More Details'],
    183: ['Let’s Get Started'],
    130: ['Explore Our Programs'],
    '130b': ['Explore Our Programs'],
    '130c': ['Explore Our Programs'],
    143: ['Join This Class'],
    193: ['More Cool Classes'],
    95: ['View All Events', 'View Details'],
    '95b': ['View All Events', 'View Details'],
    '95c': ['View All Events', 'View Details'],
    77: ['Read Our History'],
    90: ['Explore Program'],
    53: ['See more moments'],
    128: ['Choose Plan'],
    232: ['Start Free Trial'],
    91: ['View Daily Activities'],
    39: ['See all'],
    230: ['Submit'],
    75: ['Explore All Programs'],
    214: ['Read more'],
    210: ['Find Us'],
    176: ['View all subjects'],
    '176b': ['View all subjects'],
    196: ['Sign Up Now'],
    107: ['Enroll Your Child'],
    '107b': ['Enroll Your Child'],
    '107c': ['Enroll Your Child'],
    177: ['Book a free consultation'],
    219: ['Schedule a Tour'],
    146: ['Subscribe'],
    194: ['Sign Up']
  };

  function initialize() {
    for (const [number, labels] of Object.entries(selections)) {
      const section = document.querySelector(`[data-reference-section="${number}"]`);
      if (!section) continue;
      for (const button of section.querySelectorAll('a, button')) {
        const label = button.textContent.trim().replace(/\s+/g, ' ');
        if (!labels.includes(label) || button.classList.contains('selected-pill-button')) continue;
        // Read final colors, rather than an in-flight page-load color transition.
        const transition = button.style.getPropertyValue('transition');
        const transitionPriority = button.style.getPropertyPriority('transition');
        button.style.setProperty('transition', 'none', 'important');
        const style = getComputedStyle(button);
        const fill = style.backgroundColor;
        const text = style.color;
        const outline = fill === 'transparent' || fill === 'rgba(0, 0, 0, 0)';
        const paleFill = fill === 'rgb(255, 255, 255)';
        const oldIcon = button.querySelector('i');
        const oldIconFill = oldIcon ? getComputedStyle(oldIcon).backgroundColor : 'transparent';
        const hasIconFill = oldIconFill !== 'transparent' && oldIconFill !== 'rgba(0, 0, 0, 0)';
        button.style.setProperty('--pill-fill', fill);
        button.style.setProperty('--pill-text', text);
        button.style.setProperty('--pill-border', outline ? style.borderColor : 'transparent');
        button.style.setProperty('--pill-icon-fill', outline ? style.borderColor : paleFill ? hasIconFill ? oldIconFill : text : '#fff');
        const lightOutline = outline && style.borderColor === 'rgb(255, 255, 255)';
        button.style.setProperty('--pill-icon-color', outline ? lightOutline ? '#263238' : '#fff' : paleFill ? '#fff' : fill);
        const iconName = oldIcon?.classList.contains('fa-arrow-up-right-from-square')
          ? 'fa-arrow-up-right-from-square'
          : oldIcon?.classList.contains('fa-graduation-cap') ? 'fa-graduation-cap'
          : oldIcon?.classList.contains('fa-envelope') ? 'fa-envelope' : 'fa-arrow-right';
        const caption = document.createElement('span');
        caption.className = 'selected-pill-button__text';
        caption.textContent = label;
        const icon = document.createElement('i');
        icon.className = `selected-pill-button__icon fa-solid ${iconName}`;
        icon.setAttribute('aria-hidden', 'true');
        button.replaceChildren(caption, icon);
        button.classList.add('selected-pill-button');
        if (outline) button.classList.add('selected-pill-button--outline');
        if (transition) button.style.setProperty('transition', transition, transitionPriority);
        else button.style.removeProperty('transition');
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, { once: true });
  else initialize();
})();
