/* ============================================================
   KB CREATIVE — main.js
   Portfolio grid, filters, lightbox, package selection,
   scroll reveal, header state, mobile drawer, toasts.
   ============================================================ */
(function () {
  'use strict';

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ---------- WhatsApp / contact config ---------- */
  const WHATSAPP_NUMBER = '251941263180';
  const TELEGRAM_URL = 'https://t.me/Kalegzi_7';
  const EMAIL = 'kaleabjr22@gmail.com';

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  let toastTimer = null;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  /* ---------- Mobile drawer ---------- */
  const menuToggle = $('#menu-toggle');
  const drawer = $('#mobile-drawer');
  if (menuToggle && drawer) {
    menuToggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuToggle.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    $$('.drawer-link, .drawer-cta', drawer).forEach((link) =>
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* ---------- Header: scrolled state + active nav ---------- */
  const header = $('#site-header');
  const navLinks = $$('.nav-link');
  const sections = ['packages', 'showcase', 'why-us', 'testimonials', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
    const pos = window.scrollY + 120;
    let current = null;
    for (const sec of sections) {
      if (sec.offsetTop <= pos) current = sec.id;
    }
    navLinks.forEach((link) =>
      link.classList.toggle('active', link.getAttribute('href') === '#' + current)
    );
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Portfolio grid ---------- */
  const grid = $('#portfolio-grid');
  const items = (typeof window.KB_ITEMS !== 'undefined' && Array.isArray(window.KB_ITEMS))
    ? window.KB_ITEMS
    : (typeof KB_ITEMS !== 'undefined' && Array.isArray(KB_ITEMS) ? KB_ITEMS : []);

  function cardTemplate(item) {
    const el = document.createElement('article');
    el.className = 'portfolio-card reveal';
    el.dataset.category = item.category;
    el.dataset.industry = item.industry;
    el.dataset.id = item.id;
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', 'View project: ' + item.title);
    el.innerHTML =
      '<div class="portfolio-media"><img loading="lazy" src="' + item.img + '" alt="' + escapeHtml(item.title) + '"></div>' +
      '<div class="portfolio-bar">' +
        '<div class="portfolio-titles">' +
          '<h3 class="portfolio-title">' + escapeHtml(item.title) + '</h3>' +
          '<p class="portfolio-index">' + escapeHtml(item.categoryLabel) + ' · ' + item.index + '</p>' +
        '</div>' +
        '<span class="portfolio-view">View ↗</span>' +
      '</div>';
    return el;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  if (grid) items.forEach((item) => grid.appendChild(cardTemplate(item)));

  /* ---------- Filters ---------- */
  const chips = $$('.filter-chip');
  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      chips.forEach((c) => {
        c.classList.toggle('active', c === chip);
        c.setAttribute('aria-selected', String(c === chip));
      });
      const filter = chip.dataset.filter;
      $$('.portfolio-card').forEach((card) => {
        const show = filter === 'all' || card.dataset.industry === filter;
        card.classList.toggle('hidden', !show);
        if (show) card.classList.add('in');
      });
    })
  );

  /* ---------- Lightbox ---------- */
  const lightbox = $('#lightbox');
  const lbImg = $('#lightbox-img');
  const lbLabel = $('#lightbox-label');
  const lbTitle = $('#lightbox-title');
  const lbDesc = $('#lightbox-desc');
  const lbMeta = $('#lightbox-meta');
  let currentIndex = 0;
  let lastFocus = null;

  function visibleItems() {
    return items.filter((_, i) => {
      const card = grid && grid.children[i];
      return card && !card.classList.contains('hidden');
    });
  }

  function renderLightbox(item) {
    if (!item) return;
    lbImg.src = item.img;
    lbImg.alt = item.title;
    lbLabel.textContent = 'KB CREATIVE · ' + item.index;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.summary || item.description || '';
    const meta = [
      ['Discipline', item.categoryLabel],
      ['Year', item.year || '—'],
      ['Location', item.location || '—'],
      ['Client', item.client || '—']
    ];
    lbMeta.innerHTML = meta
      .map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + escapeHtml(v) + '</dd></div>')
      .join('');
  }

  function openLightbox(item) {
    const list = visibleItems();
    currentIndex = Math.max(0, list.indexOf(item));
    renderLightbox(item);
    lastFocus = document.activeElement;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    $('.lightbox-close').focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  function step(dir) {
    const list = visibleItems();
    if (!list.length) return;
    currentIndex = (currentIndex + dir + list.length) % list.length;
    renderLightbox(list[currentIndex]);
  }

  if (grid) {
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.portfolio-card');
      if (!card) return;
      const item = items.find((i) => i.id === card.dataset.id);
      if (item) openLightbox(item);
    });
    grid.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.portfolio-card');
      if (!card) return;
      e.preventDefault();
      const item = items.find((i) => i.id === card.dataset.id);
      if (item) openLightbox(item);
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target.closest('[data-lightbox-close]')) closeLightbox();
    });
    $('#lightbox-prev').addEventListener('click', () => step(-1));
    $('#lightbox-next').addEventListener('click', () => step(1));
    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    });
  }

  /* ---------- Package selection ---------- */
  const badge = $('#selected-package-badge');
  const badgeName = $('#selected-package-name');
  const whatsappCta = $('#whatsapp-cta');
  const defaultWa = whatsappCta ? whatsappCta.href : '';

  function selectPackage(name, price) {
    $$('.package-card').forEach((card) =>
      card.classList.toggle('selected', card.dataset.package === name)
    );
    if (badge && badgeName) {
      badgeName.textContent = name + ' — ' + price;
      badge.hidden = false;
    }
    if (whatsappCta) {
      const text =
        'Hello KB Creative! I would like to book the ' + name + ' (' + price + '). ' +
        'Please share the next steps, timeline and payment details.';
      whatsappCta.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
    }
    toast('Selected: ' + name + ' — ' + price);
    const contact = document.getElementById('contact');
    if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function clearPackage() {
    $$('.package-card').forEach((card) => card.classList.remove('selected'));
    if (badge) badge.hidden = true;
    if (whatsappCta) whatsappCta.href = defaultWa;
    toast('Package selection cleared');
  }

  $$('.package-choose').forEach((btn) =>
    btn.addEventListener('click', () =>
      selectPackage(btn.dataset.package, btn.dataset.price)
    )
  );
  const clearBtn = $('#clear-package');
  if (clearBtn) clearBtn.addEventListener('click', clearPackage);

  /* ---------- Copy inquiry ---------- */
  const copyBtn = $('#copy-inquiry');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const selected =
        badge && !badge.hidden && badgeName ? 'Selected package: ' + badgeName.textContent + '. ' : '';
      const msg =
        'Hello KB Creative! ' + selected +
        'I am interested in a design project (brand identity / social media design / architecture & 3D visualization). ' +
        'Here is a short brief about my business: ';
      const done = () => toast('Inquiry message copied — paste it on WhatsApp or Telegram');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).then(done, () => fallbackCopy(msg, done));
      } else {
        fallbackCopy(msg, done);
      }
    });
  }

  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (err) { toast('Copy failed — please copy the text manually'); }
    document.body.removeChild(ta);
  }

  /* ---------- Smooth in-page scrolling ---------- */
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href').slice(1);
      const target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (history.pushState) history.pushState(null, '', '#' + id);
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }
})();
