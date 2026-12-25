(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Keep the copyright year current
  var year = String(new Date().getFullYear());
  document.querySelectorAll('[data-current-year]').forEach(function (el) {
    el.textContent = year;
  });

  // Contact form: send in the background and show the result on the page.
  // Without JavaScript the form still works and opens the form service's own page.
  var form = document.querySelector('[data-contact-form]');
  if (form && window.fetch) {
    var status = form.querySelector('[data-form-status]');
    var button = form.querySelector('[type="submit"]');
    var show = function (text, isError) {
      status.classList.toggle('is-error', !!isError);
      status.textContent = text;
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.elements.access_key.value) {
        show('Preview only: add the access_key in _data/contact.yml to send enquiries.', true);
        return;
      }
      button.disabled = true;
      show(form.dataset.sending);
      fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      }).then(function (response) {
        return response.json().then(function (result) {
          if (!response.ok || !result.success) throw new Error('Not sent');
        });
      }).then(function () {
        form.reset();
        show(form.dataset.success);
      }).catch(function () {
        show(form.dataset.error, true);
      }).then(function () {
        button.disabled = false;
      });
    });
  }
})();
