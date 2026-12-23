/* =====================================================================
   JITENDRA KUMAR — EXECUTIVE PORTFOLIO INTERACTIONS
   ===================================================================== */

(() => {
  'use strict';

  const PROFILE = {
    fullName: 'Jitendra Kumar',
    org: 'Poonawalla Fincorp Limited',
    title: 'Area Sales Manager - Consumer Durable Loan',
    phoneIntl: '+919798615200',
    phoneDisplay: '+91 9798615200',
    waNumber: '919798615200',
    email: 'jitendra.kumar6@poonawallafincorp.com',
    website: 'https://www.poonawallafincorp.com',
    addressStreet: 'Office No.105 1st Floor Pandey Plaza Exhibition Road',
    addressCity: 'Patna',
    addressState: 'Bihar',
    addressPin: '800001',
    addressCountry: 'India',
  };

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Current Year ─────────────────────────────────────────────────── */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── Toast Helper ─────────────────────────────────────────────────── */
  const toastEl = $('#toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ── Theme Toggle (Light / Dark) ──────────────────────────────────── */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('jk_portfolio_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  }

  const themeToggle = $('#themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('jk_portfolio_theme', next);
      showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
    });
  }

  /* ── Sticky Header Border & Mobile Drawer ─────────────────────────── */
  const header = $('#siteHeader');
  const updateHeaderScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 14);
  };
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  const menuToggle = $('#menuToggle');
  const mobileDrawer = $('#mobileDrawer');
  function setDrawer(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.hidden = !open;
  }
  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setDrawer(!isOpen);
  });
  $$('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  /* ── Active Navigation Highlight on Scroll ────────────────────────── */
  const navLinks = $$('.nav-link');
  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === id);
    });
  };
  const sections = navLinks
    .map((link) => $(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveNav('#top');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!visible[0]) return;
        setActiveNav(`#${visible[0].target.id}`);
      },
      { threshold: [0.25, 0.55], rootMargin: '-80px 0px -35% 0px' }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  /* ── Scroll Reveal ────────────────────────────────────────────────── */
  const revealEls = $$('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ── Interactive 3D Visiting Card (Flip + Subtle Tilt) ────────────── */
  const card = $('#businessCard');
  const cardStage = $('#cardStage');
  const flipBtn = $('#flipBtn');

  function toggleCardFlip() {
    if (!card) return;
    const flipped = card.classList.toggle('is-flipped');
    card.setAttribute('aria-pressed', String(flipped));
  }

  card?.addEventListener('click', toggleCardFlip);
  flipBtn?.addEventListener('click', toggleCardFlip);

  if (card && cardStage && !prefersReducedMotion) {
    cardStage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = cardStage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-x', `${(-py * 7).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${(px * 9).toFixed(2)}deg`);
    });

    cardStage.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  }

  /* ── Save Contact (.vcf vCard 3.0) ────────────────────────────────── */
  function downloadVCard() {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${PROFILE.fullName}`,
      `ORG:${PROFILE.org}`,
      `TITLE:${PROFILE.title}`,
      `TEL;TYPE=WORK,CELL:${PROFILE.phoneIntl}`,
      `EMAIL:${PROFILE.email}`,
      `URL:${PROFILE.website}`,
      `ADR;TYPE=WORK:;;${PROFILE.addressStreet};${PROFILE.addressCity};${PROFILE.addressState};${PROFILE.addressPin};${PROFILE.addressCountry}`,
      'END:VCARD',
    ].join('\r\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Jitendra-Kumar-Poonawalla-Fincorp.vcf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Contact card (.vcf) downloaded');
    setDrawer(false);
  }

  $$('[data-action="save-vcard"]').forEach((btn) => {
    btn.addEventListener('click', downloadVCard);
  });

  /* ── Copy to Clipboard Helper ─────────────────────────────────────── */
  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied`);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
      showToast(`${label} copied`);
    }
  }

  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.dataset.copy, btn.dataset.label || 'Value');
    });
  });

  /* ── Share Card Button ────────────────────────────────────────────── */
  const shareBtn = $('#shareBtn');
  shareBtn?.addEventListener('click', async () => {
    const shareText = `${PROFILE.fullName} — ${PROFILE.title}, ${PROFILE.org} | ${PROFILE.phoneDisplay} | ${PROFILE.email}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${PROFILE.fullName} | Poonawalla Fincorp`,
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    copyText(shareText, 'Contact details');
  });

  /* ── WhatsApp Inquiry Form ────────────────────────────────────────── */
  const form = $('#inquiryForm');
  const formError = $('#formError');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const topic = String(data.get('topic') || 'General Inquiry').trim();
    const message = String(data.get('message') || '').trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (!name) {
      showError('Please enter your full name.');
      $('#senderName')?.focus();
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      showError('Please enter a valid 10-digit mobile number.');
      $('#senderPhone')?.focus();
      return;
    }
    if (!message) {
      showError('Please enter a brief message.');
      $('#senderMessage')?.focus();
      return;
    }

    if (formError) formError.hidden = true;

    const text = [
      `Hello Jitendra,`,
      ``,
      `Name: ${name}`,
      `Mobile: ${phone}`,
      `Topic: ${topic}`,
      `Message: ${message}`,
    ].join('\n');

    window.open(
      `https://wa.me/${PROFILE.waNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    showToast('Opening WhatsApp...');
  });

  function showError(msg) {
    if (!formError) return;
    formError.textContent = msg;
    formError.hidden = false;
  }
})();
