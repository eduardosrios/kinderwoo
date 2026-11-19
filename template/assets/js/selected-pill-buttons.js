/* Optional markup enhancement for portable horizontal buttons. */
(() => {
  'use strict';

  function initialize() {
    document.querySelectorAll('.site-button-filled, .site-button-outline').forEach(button => {
      if (button.querySelector('.site-button__text')) return;
      const label = button.textContent.trim().replace(/\s+/g, ' ');
      const oldIcon = button.querySelector('i');
      const iconName = [...(oldIcon?.classList || [])].find(name => name.startsWith('fa-') && !['fa-solid', 'fa-regular', 'fa-brands'].includes(name)) || 'fa-arrow-right';
      const caption = document.createElement('span');
      caption.className = 'site-button__text';
      caption.textContent = label;
      if (!oldIcon) {
        button.replaceChildren(caption);
        return;
      }
      const icon = document.createElement('i');
      icon.className = `site-button__icon fa-solid ${iconName}`;
      icon.setAttribute('aria-hidden', 'true');
      button.replaceChildren(caption, icon);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, { once: true });
  else initialize();
})();
