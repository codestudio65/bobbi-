/* ==========================================================
   Bobii Alkaline Construction & Trading
   Behaviour: menu, gallery + lightbox, service pre-fill,
   enquiry form validation and submission, WhatsApp, year.
   Settings and gallery content live in data/site-data.js
   ========================================================== */
(function () {
  'use strict';

  var SITE = window.BOBII_SITE || {};
  var COMPANY_EMAIL = 'bobiialkaline@gmail.com';
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Hide the logo image until a real logo file exists ---------- */
  document.querySelectorAll('.brand-logo').forEach(function (img) {
    img.addEventListener('error', function () { img.style.display = 'none'; });
  });

  /* ---------- Header shadow on scroll ---------- */
  var header = $('site-header');
  var spyIds = ['home', 'about', 'services', 'projects', 'history', 'contact'];
  var spyLinks = document.querySelectorAll('.nav-desktop a, .mobile-menu a:not(.btn)');
  var ticking = false;
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    var current = spyIds[0];
    spyIds.forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec && sec.getBoundingClientRect().top <= 160) { current = id; }
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) { current = 'contact'; }
    spyLinks.forEach(function (a) {
      if (a.getAttribute('href') === '#' + current) { a.setAttribute('aria-current', 'true'); }
      else { a.removeAttribute('aria-current'); }
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- Gentle fade-in as sections scroll into view ---------- */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) { return; }
        var t = en.target;
        t.classList.add('is-visible');
        io.unobserve(t);
        setTimeout(function () { t.classList.remove('reveal', 'is-visible'); t.style.transitionDelay = ''; }, 1100);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    document.querySelectorAll('.section-head, .service, .about-media, .about-text, .tl-item, .contact-info, .quote-form, .filters, .footer-grid > div').forEach(function (t) {
      if (t.getBoundingClientRect().top < window.innerHeight) { return; }
      if (t.classList.contains('service')) { t.style.transitionDelay = (Array.prototype.indexOf.call(t.parentNode.children, t) % 4) * 70 + 'ms'; }
      t.classList.add('reveal');
      io.observe(t);
    });
  }

  /* ---------- Mobile menu ---------- */
  var burger = $('burger');
  var menu = $('mobile-menu');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) { setMenu(false); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); } });
  window.addEventListener('resize', function () { if (window.innerWidth > 960) { setMenu(false); } });

  /* ---------- Footer year ---------- */
  $('year').textContent = new Date().getFullYear();

  /* ---------- WhatsApp button (only when a number is configured) ---------- */
  var waNumber = (SITE.whatsappNumber || '').replace(/\D/g, '');
  if (waNumber) {
    var wa = $('wa-float');
    wa.href = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent('Hello Bobii Alkaline Construction & Trading, I would like to make an enquiry.');
    wa.hidden = false;
  }

  /* ---------- Gallery ---------- */
  var projects = Array.isArray(SITE.projects) ? SITE.projects : [];
  var gallery = $('gallery');
  var empty = $('gallery-empty');
  var currentList = [];
  var currentFilter = 'all';

  $('gallery-notice').hidden = !projects.some(function (p) { return p.illustrative; });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (text) { n.textContent = text; }
    return n;
  }

  function captionFor(p) {
    var t = p.title || '';
    if (p.location) { t += ' · ' + p.location; }
    return t;
  }

  function renderGallery() {
    currentList = projects.filter(function (p) { return currentFilter === 'all' || p.category === currentFilter; });
    gallery.textContent = '';
    currentList.forEach(function (p, i) {
      var li = el('li');
      var btn = el('button', 'g-item');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'View larger image: ' + captionFor(p));
      var img = el('img');
      img.src = p.thumb || p.image; img.alt = p.alt || captionFor(p);
      img.loading = 'lazy'; img.decoding = 'async'; img.width = 1200; img.height = 800;
      img.addEventListener('load', function () { img.classList.add('is-loaded'); });
      if (img.complete && img.naturalWidth) { img.classList.add('is-loaded'); }
      btn.appendChild(img);
      btn.appendChild(el('span', 'g-cap', captionFor(p)));
      if (p.illustrative) { btn.appendChild(el('span', 'badge', 'Illustrative image')); }
      btn.addEventListener('click', function () { openLightbox(i, btn); });
      li.appendChild(btn);
      gallery.appendChild(li);
    });
    empty.hidden = currentList.length > 0;
  }

  document.querySelectorAll('.filters .chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      currentFilter = chip.getAttribute('data-filter');
      document.querySelectorAll('.filters .chip').forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderGallery();
    });
  });
  renderGallery();

  /* ---------- Lightbox ---------- */
  var lb = $('lightbox');
  var lbImg = $('lb-img');
  var lbCap = $('lb-cap');
  var lbIndex = 0;
  var lbOpener = null;

  function showLightbox(i) {
    if (!currentList.length) { return; }
    lbIndex = (i + currentList.length) % currentList.length;
    var p = currentList[lbIndex];
    lbImg.src = p.image;
    lbImg.alt = p.alt || captionFor(p);
    lbCap.textContent = captionFor(p) + (p.description ? ' — ' + p.description : '');
    [1, -1].forEach(function (o) { var n = currentList[(lbIndex + o + currentList.length) % currentList.length]; if (n) { new Image().src = n.image; } });
  }
  function openLightbox(i, opener) {
    lbOpener = opener;
    showLightbox(i);
    if (typeof lb.showModal === 'function') { lb.showModal(); } else { lb.setAttribute('open', ''); }
  }
  function closeLightbox() {
    if (typeof lb.close === 'function') { lb.close(); } else { lb.removeAttribute('open'); }
    if (lbOpener) { lbOpener.focus(); }
  }
  $('lb-close').addEventListener('click', closeLightbox);
  $('lb-prev').addEventListener('click', function () { showLightbox(lbIndex - 1); });
  $('lb-next').addEventListener('click', function () { showLightbox(lbIndex + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) { closeLightbox(); } });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { showLightbox(lbIndex - 1); }
    if (e.key === 'ArrowRight') { showLightbox(lbIndex + 1); }
  });
  lb.addEventListener('close', function () { if (lbOpener) { lbOpener.focus(); } });

  /* ---------- Service "Enquire" links pre-select the service ---------- */
  var serviceSelect = $('f-service');
  document.querySelectorAll('[data-service]').forEach(function (a) {
    a.addEventListener('click', function () {
      serviceSelect.value = a.getAttribute('data-service');
      clearError(serviceSelect.closest('.field'), 'e-service');
      setTimeout(function () { $('f-name').focus({ preventScroll: true }); }, 600);
    });
  });

  /* ---------- Enquiry form ---------- */
  var form = $('quote');
  var status = $('form-status');
  var submitBtn = $('submit-btn');

  function setError(field, id, msg) {
    field.classList.add('has-error');
    $(id).textContent = msg;
    var input = field.querySelector('input, select, textarea');
    if (input) { input.setAttribute('aria-invalid', 'true'); }
  }
  function clearError(field, id) {
    if (!field) { return; }
    field.classList.remove('has-error');
    $(id).textContent = '';
    var input = field.querySelector('input, select, textarea');
    if (input) { input.removeAttribute('aria-invalid'); }
  }

  var checks = [
    { input: 'f-name', error: 'e-name', test: function (v) { return v.length >= 2; }, msg: 'Please enter your full name.' },
    { input: 'f-phone', error: 'e-phone', test: function (v) { var d = v.replace(/[\s\-().]/g, ''); return /^\+?\d{9,15}$/.test(d); }, msg: 'Please enter a valid phone number, for example 0245952041.' },
    { input: 'f-email', error: 'e-email', test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }, msg: 'Please enter a valid email address.' },
    { input: 'f-service', error: 'e-service', test: function (v) { return v !== ''; }, msg: 'Please choose the service you need.' },
    { input: 'f-location', error: 'e-location', test: function (v) { return v.length >= 2; }, msg: 'Please tell us the project location.' },
    { input: 'f-desc', error: 'e-desc', test: function (v) { return v.length >= 10; }, msg: 'Please describe your project in a few words (at least 10 characters).' }
  ];

  function validate() {
    var firstBad = null;
    checks.forEach(function (c) {
      var input = $(c.input);
      var field = input.closest('.field');
      if (c.test(input.value.trim())) { clearError(field, c.error); }
      else { setError(field, c.error, c.msg); if (!firstBad) { firstBad = input; } }
    });
    var radio = form.querySelector('input[name="contactMethod"]:checked');
    var rf = form.querySelector('.radio-group');
    if (radio) { clearError(rf, 'e-contact'); }
    else { setError(rf, 'e-contact', 'Please choose how we should contact you.'); if (!firstBad) { firstBad = form.querySelector('input[name="contactMethod"]'); } }
    return firstBad;
  }

  checks.forEach(function (c) {
    var input = $(c.input);
    var ev = input.tagName === 'SELECT' ? 'change' : 'blur';
    input.addEventListener(ev, function () {
      var field = input.closest('.field');
      if (c.test(input.value.trim())) { clearError(field, c.error); } else { setError(field, c.error, c.msg); }
    });
    input.addEventListener('input', function () {
      if (input.closest('.field').classList.contains('has-error') && c.test(input.value.trim())) { clearError(input.closest('.field'), c.error); }
    });
  });
  form.querySelectorAll('input[name="contactMethod"]').forEach(function (r) {
    r.addEventListener('change', function () { clearError(form.querySelector('.radio-group'), 'e-contact'); });
  });

  function collect() {
    var data = {
      'Full Name': $('f-name').value.trim(),
      'Phone Number': $('f-phone').value.trim(),
      'Email Address': $('f-email').value.trim(),
      'Service Required': $('f-service').value,
      'Project Location': $('f-location').value.trim(),
      'Estimated Budget': $('f-budget').value.trim() || 'Not given',
      'Project Description': $('f-desc').value.trim(),
      'Preferred Contact Method': (form.querySelector('input[name="contactMethod"]:checked') || {}).value || ''
    };
    return data;
  }

  function mailtoFor(data) {
    var body = Object.keys(data).map(function (k) { return k + ': ' + data[k]; }).join('\n');
    return 'mailto:' + COMPANY_EMAIL + '?subject=' + encodeURIComponent('Enquiry: ' + data['Service Required']) + '&body=' + encodeURIComponent(body);
  }

  function showStatus(kind, html, focus) {
    status.className = 'form-status ' + (kind === 'success' ? 'is-success' : 'is-error');
    status.textContent = '';
    html(status);
    status.hidden = false;
    if (focus) { status.focus(); }
  }

  function fallbackBlock(data, lead) {
    return function (box) {
      var p = el('p', '', lead);
      box.appendChild(p);
      var p2 = el('p', '', 'You can also call 0303983696 or 0245952041.');
      box.appendChild(p2);
      var a = el('a', 'btn btn-navy', 'Send this request by email');
      a.href = mailtoFor(data);
      box.appendChild(a);
    };
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.hidden = true;

    /* Spam trap: bots fill hidden fields */
    if (form.querySelector('[name="_gotcha"]').value) { return; }

    var bad = validate();
    if (bad) {
      bad.focus();
      return;
    }

    var data = collect();
    var endpoint = (SITE.formEndpoint || '').trim();

    if (!endpoint) {
      showStatus('error', fallbackBlock(data, 'Online submission has not been set up on this website yet, so your request has not been sent.'), true);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (res) {
      if (!res.ok) { throw new Error('Server responded ' + res.status); }
      showStatus('success', function (box) {
        box.appendChild(el('p', '', 'Thank you, ' + data['Full Name'] + '. Your request has been sent. We will contact you by ' + data['Preferred Contact Method'].toLowerCase() + '.'));
      }, true);
      form.reset();
    }).catch(function () {
      showStatus('error', fallbackBlock(data, 'Sorry, your request could not be sent. Please try again, or send it by email or phone.'), true);
    }).then(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Enquiry';
    });
  });
})();
