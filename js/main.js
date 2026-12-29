/* Apex Motors — vanilla JS (no dependencies) */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var toggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('nav-menu');
  var toTop = document.getElementById('to-top');

  /* ---------- Header background + back-to-top button on scroll ---------- */
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 60);
    if (toTop) toTop.classList.toggle('is-visible', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  function setMenu(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    document.addEventListener('click', function (e) {
      if (header && !header.contains(e.target) && menu.classList.contains('is-open')) {
        setMenu(false);
      }
    });
  }

  /* ---------- Scroll-spy: highlight the active section in the nav ---------- */
  if (menu && 'IntersectionObserver' in window) {
    var navLinks = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]'));
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    navLinks.forEach(function (a) {
      var section = document.querySelector(a.getAttribute('href'));
      if (section) spy.observe(section);
    });
  }

  /* ---------- Pre-fill vehicle selector from inventory & offer CTAs ---------- */
  var vehicleSelect = document.getElementById('vehicle');
  var messageInput = document.getElementById('message');
  document.querySelectorAll('[data-vehicle]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var model = trigger.getAttribute('data-vehicle');
      if (vehicleSelect && model) {
        Array.prototype.some.call(vehicleSelect.options, function (opt) {
          if (opt.text === model || opt.value === model) {
            vehicleSelect.value = opt.value || opt.text;
            return true;
          }
          return false;
        });
      }
      if (messageInput && !messageInput.value.trim() && model) {
        messageInput.value = 'I would like to schedule a test drive and request pricing details for the ' + model + '.';
      }
    });
  });

  /* ---------- Minimum test-drive date = today ---------- */
  var dateInput = document.getElementById('date');
  if (dateInput) {
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = yyyy + '-' + mm + '-' + dd;
  }

  /* ---------- Animated statistics counters ---------- */
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var statNodes = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;
    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }
    var duration = 1200;
    var start = performance.now();
    function tick(now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (statNodes.length && 'IntersectionObserver' in window) {
    var statsObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    statNodes.forEach(function (node) { statsObserver.observe(node); });
  }

  /* ---------- Static-friendly test-drive / contact form ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    var status = form.querySelector('.form-status');
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var validateField = function (input) {
      var field = input.closest('.field');
      var value = input.value.trim();
      var msg = '';
      if (!value) msg = 'This field is required.';
      else if (input.type === 'email' && !emailRe.test(value)) msg = 'Please enter a valid email address.';
      field.classList.toggle('has-error', !!msg);
      var errEl = field.querySelector('.field-error');
      if (errEl) errEl.textContent = msg;
      input.setAttribute('aria-invalid', String(!!msg));
      return !msg;
    };

    var validate = function () {
      var firstInvalid = null;
      form.querySelectorAll('[required]').forEach(function (input) {
        if (!validateField(input) && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) firstInvalid.focus();
      return !firstInvalid;
    };

    var setStatus = function (text, type) {
      status.textContent = text;
      status.className = 'form-status ' + (type || '');
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      var data = new FormData(form);

      if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
        var name = String(data.get('name') || '').trim();
        var chosenVehicle = String(data.get('vehicle') || '').trim();
        var vehicleNote = chosenVehicle ? ' for the ' + chosenVehicle : '';
        form.reset();
        setStatus(
          'Thank you, ' + name + '! Your test-drive request' + vehicleNote + ' is confirmed (demo mode — configure Formspree to enable live submissions).',
          'ok'
        );
        return;
      }

      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      setStatus('Sending request…');
      fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error(res.statusText);
          form.reset();
          setStatus('Thank you! Your test-drive request has been sent — our team will confirm shortly.', 'ok');
        })
        .catch(function () {
          setStatus('Sorry, something went wrong. Please email us directly at ' + form.dataset.mailto + '.', 'err');
        })
        .finally(function () { button.disabled = false; });
    });

    form.querySelectorAll('[required]').forEach(function (input) {
      input.addEventListener('input', function () {
        if (input.closest('.field').classList.contains('has-error')) validateField(input);
      });
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
