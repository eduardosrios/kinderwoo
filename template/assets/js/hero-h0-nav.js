(() => {
  'use strict';

  const nav = document.querySelector('.hero-h0__desktop-nav');
  if (!nav) return;

  const maxVisibleItems = 5;
  const items = [...nav.querySelectorAll(':scope > .hero-h0__nav-item')];
  const controls = items.map(item => item.matches('a') ? item : item.querySelector('button'));
  const more = nav.querySelector('.hero-h0__nav-more');
  const toggle = more.querySelector('button');
  const panel = more.querySelector('.dropdown-menu');
  let visibleCount = items.length;

  const entries = controls.map(control => {
    const entry = document.createElement('li');
    entry.hidden = true;
    if (control.matches('a')) {
      const link = control.cloneNode(true);
      link.className = 'dropdown-item';
      entry.append(link);
    } else {
      // Bootstrap dropdowns share one open menu. Use a disclosure for grouped links here.
      const group = document.createElement('details');
      const label = document.createElement('summary');
      const links = control.nextElementSibling.cloneNode(true);
      label.className = 'dropdown-item';
      label.textContent = control.getAttribute('aria-label') || control.textContent.trim();
      links.removeAttribute('class');
      group.append(label, links);
      entry.append(group);
    }
    return entry;
  });
  panel.append(...entries);

  function closeDropdown(control) {
    window.bootstrap?.Dropdown.getInstance(control)?.hide();
  }

  function fitNavigation() {
    const available = nav.getBoundingClientRect().width;
    if (!available) return;

    nav.classList.add('is-measuring');
    const widths = items.map(item => item.getBoundingClientRect().width);
    const moreWidth = more.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(nav).columnGap);
    nav.classList.remove('is-measuring');

    const totalWidth = widths.reduce((sum, width) => sum + width, 0) + Math.max(0, widths.length - 1) * gap;
    const needsOverflow = items.length > maxVisibleItems || totalWidth > available;
    let remaining = available - (needsOverflow ? moreWidth : 0);
    let count = 0;
    while (count < Math.min(maxVisibleItems, items.length)) {
      const required = widths[count] + (count > 0 || needsOverflow ? gap : 0);
      if (required > remaining) break;
      remaining -= required;
      count++;
    }
    if (count === visibleCount) return;

    const focus = document.activeElement;
    const focusedItem = items.findIndex(item => item.contains(focus));
    const focusedEntry = entries.findIndex(entry => entry.contains(focus));

    items.forEach((item, index) => {
      const movesToOverflow = index >= count;
      if (movesToOverflow && !item.hidden) closeDropdown(controls[index]);
      item.hidden = movesToOverflow;
      entries[index].hidden = !movesToOverflow;
    });

    const allFit = count === items.length;
    if (allFit) closeDropdown(toggle);
    more.hidden = allFit;
    visibleCount = count;

    if (focusedItem >= count) {
      toggle.focus();
    } else if (focusedEntry >= 0 && focusedEntry < count) {
      closeDropdown(toggle);
      controls[focusedEntry].focus();
    } else if (allFit && focus === toggle) {
      controls[count - 1]?.focus();
    }
  }

  panel.addEventListener('click', event => {
    if (event.target.closest('a')) closeDropdown(toggle);
  });

  fitNavigation();
  new ResizeObserver(fitNavigation).observe(nav);
  document.fonts.ready.then(fitNavigation);
})();
