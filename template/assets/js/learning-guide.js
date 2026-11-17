(() => {
  'use strict';
  const form = document.querySelector('[data-reference-section="39"] .learning-connections__ebook');
  if (!form) return;
  form.addEventListener('submit', event => {
    if (event.defaultPrevented) return;
    event.preventDefault();
    if (!form.reportValidity()) return;
    form.querySelector('.restored-form__status').textContent = 'Your details are ready. This preview does not send messages. Please contact hello@kinderwoo.com to continue.';
  });
})();
