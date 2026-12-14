(() => {
  'use strict';

  const nav = document.querySelector('.hero-h0__desktop-nav');
  if (!nav) return;

  const storeActions = document.querySelector('.hero-h0__store-actions');
  if (storeActions) {
    const labels = [...storeActions.querySelectorAll('.hero-h0__store-label-text')];
    const reserveStoreWidth = () => {
      const widestLabel = Math.max(0, ...labels.map(label => label.getBoundingClientRect().width));
      storeActions.style.setProperty('--h0-store-max-label-width', `${widestLabel}px`);
    };
    const labelObserver = new ResizeObserver(reserveStoreWidth);
    labels.forEach(label => labelObserver.observe(label));
    reserveStoreWidth();
  }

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

  const dropdownToggles = nav.querySelectorAll(':scope > .dropdown > [data-bs-toggle="dropdown"]');
  for (const button of dropdownToggles) {
    const dropdown = button.parentElement;
    const menu = button.nextElementSibling;
    let closeTimer;
    let openedByHover = false;

    button.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || button.classList.contains('show')) return;
      const Dropdown = window.bootstrap?.Dropdown;
      if (!Dropdown) return;

      const previousFocus = document.activeElement;
      for (const other of dropdownToggles) {
        if (other !== button) closeDropdown(other);
      }
      Dropdown.getOrCreateInstance(button).show();
      openedByHover = button.classList.contains('show');

      // Bootstrap focuses the toggle on open. Hover should preserve keyboard focus.
      if (document.activeElement === button && previousFocus !== button) {
        if (previousFocus === document.body) button.blur();
        else previousFocus?.focus({preventScroll: true});
      }
    });

    dropdown.addEventListener('pointerenter', () => clearTimeout(closeTimer));
    dropdown.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse' || !openedByHover) return;
      // Let the pointer cross the small gap between the toggle and Popper's menu.
      closeTimer = setTimeout(() => {
        if (!menu.contains(document.activeElement)) closeDropdown(button);
      }, 180);
    });
    button.addEventListener('hidden.bs.dropdown', () => {
      clearTimeout(closeTimer);
      openedByHover = false;
    });
  }

  function fitNavigation() {
    const available = nav.getBoundingClientRect().width;
    if (!available) return;

    nav.classList.add('is-measuring');
    const widths = items.map(item => item.getBoundingClientRect().width);
    const endPadding = parseFloat(getComputedStyle(controls[0] ?? nav).paddingInlineEnd);
    const moreWidth = more.getBoundingClientRect().width;
    nav.classList.remove('is-measuring');

    const totalWidth = widths.reduce((sum, width) => sum + width, 0);
    // Only the last visible item gives up its trailing padding.
    const needsOverflow = items.length > maxVisibleItems || totalWidth - endPadding > available;
    let remaining = available + endPadding - (needsOverflow ? moreWidth : 0);
    let count = 0;
    while (count < Math.min(maxVisibleItems, items.length) && widths[count] <= remaining) {
      remaining -= widths[count];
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
