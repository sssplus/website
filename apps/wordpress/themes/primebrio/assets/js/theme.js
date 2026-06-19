(function () {
  'use strict';

  /* ── Scroll-to-top ───────────────────────────────────────── */
  const btn = document.getElementById('scroll-top');
  if (btn) {
    window.addEventListener('scroll', function () {
      btn.classList.toggle('visible', window.scrollY > 400);
    });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Mobile nav toggle ───────────────────────────────────── */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu   = document.getElementById('nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const open = navMenu.classList.toggle('hidden');
      navToggle.setAttribute('aria-expanded', String(!open));
    });
  }

  /* ── Contact form (AJAX) ─────────────────────────────────── */
  const form = document.getElementById('primebrio-contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const submitBtn = form.querySelector('[type="submit"]');
      const notice    = document.getElementById('form-notice');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';

      const data = new FormData(form);
      data.append('action', 'primebrio_contact');
      data.append('nonce',  primebrioAjax.nonce);

      fetch(primebrioAjax.ajaxUrl, { method: 'POST', body: data })
        .then(function (res) { return res.json(); })
        .then(function (res) {
          notice.className = 'form-notice ' +
            (res.success ? 'form-notice--success' : 'form-notice--error');
          notice.textContent = res.data.message;
          notice.style.display = 'block';
          if (res.success) form.reset();
        })
        .catch(function () {
          notice.className = 'form-notice form-notice--error';
          notice.textContent = 'An unexpected error occurred. Please try again.';
          notice.style.display = 'block';
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="inline w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>Submit RFQ';
        });
    });
  }
})();
