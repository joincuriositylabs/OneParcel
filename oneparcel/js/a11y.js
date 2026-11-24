// Accessibility helpers shared by every page.
//  1. "Pause animations": the ticker, the car on the track, the changing headline word and hover sweeps stop (WCAG 2.2.2).
//     It starts paused for visitors whose device asks for reduced motion, and the choice is remembered ("op_motion").
//  2. The language menu is keyboard friendly: it opens with focus inside, arrow keys move, Escape returns to the button.
//  3. The barcode scanner behaves like a real dialog: focus moves in, Tab stays inside, Escape closes, focus returns.
(function () {
  const root = document.documentElement;
  const MOTION_KEY = 'op_motion';

  // ── 1. pause animations ──
  const readMotion = () => { try { return localStorage.getItem(MOTION_KEY); } catch { return null; } };
  const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function applyMotion(paused, remember) {
    root.classList.toggle('motion-paused', paused);
    if (remember) { try { localStorage.setItem(MOTION_KEY, paused ? 'paused' : 'playing'); } catch {} }
    const b = document.getElementById('opMotionBtn');
    if (b) { b.setAttribute('aria-pressed', String(paused)); b.textContent = t(paused ? 'footPlay' : 'footPause'); }
  }
  const saved = readMotion();
  applyMotion(saved ? saved === 'paused' : reduced(), false);
  document.addEventListener('click', e => { if (e.target.closest('#opMotionBtn')) applyMotion(!root.classList.contains('motion-paused'), true); });
  if (typeof onLangChange === 'function') onLangChange(() => applyMotion(root.classList.contains('motion-paused'), false));
  window.opMotionPaused = () => root.classList.contains('motion-paused');

  // ── 2. language menu ──
  const langBtn = document.getElementById('langBtn');
  const menu = () => document.querySelector('.lang-menu');
  const items = () => [...(menu() ? menu().querySelectorAll('.lang-item') : [])];
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      setTimeout(() => {
        const m = menu();
        if (m && m.classList.contains('open')) { const cur = m.querySelector('.lang-item.active') || items()[0]; if (cur) cur.focus({ preventScroll: true }); }
      }, 0);
    });
    // Escape is also handled by i18n.js (it closes the menu). Here, before it runs, we only remember where focus was so we can return it.
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && document.activeElement && document.activeElement.classList.contains('lang-item')) setTimeout(() => langBtn.focus({ preventScroll: true }), 0);
    }, true);
    document.addEventListener('keydown', e => {
      const m = menu(); if (!m || !m.classList.contains('open')) return;
      const list = items(), i = list.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length].focus({ preventScroll: true }); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus({ preventScroll: true }); }
      else if (e.key === 'Home') { e.preventDefault(); list[0].focus({ preventScroll: true }); }
      else if (e.key === 'End') { e.preventDefault(); list[list.length - 1].focus({ preventScroll: true }); }
      else if (e.key === 'Tab') { m.classList.remove('open'); langBtn.setAttribute('aria-expanded', 'false'); }
    });
  }

  // ── 3. barcode scanner dialog ──
  window.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('qrModalOverlay');
    if (!overlay) return;
    const dialog = overlay.querySelector('.qr-modal');
    const title = overlay.querySelector('.qr-modal-title');
    const closeBtn = overlay.querySelector('.qr-close');
    const video = document.getElementById('qrVideo');
    if (title && !title.id) title.id = 'qrModalTitle';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', title.id);
    if (closeBtn) { closeBtn.setAttribute('aria-label', t('qrClose') || 'Close'); closeBtn.type = 'button'; }
    if (video) video.setAttribute('aria-label', t('qrTitle'));
    const text = () => { if (closeBtn) closeBtn.setAttribute('aria-label', t('qrClose')); if (video) video.setAttribute('aria-label', t('qrTitle')); };
    if (typeof onLangChange === 'function') onLangChange(text);

    let opener = null;
    const focusables = () => [...dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(el => !el.disabled && el.offsetParent !== null);
    const open0 = window.openQRScanner, close0 = window.closeQRScanner;
    if (typeof open0 === 'function') window.openQRScanner = function () { opener = document.activeElement; const r = open0.apply(this, arguments); setTimeout(() => { if (closeBtn) closeBtn.focus({ preventScroll: true }); }, 50); return r; };
    if (typeof close0 === 'function') window.closeQRScanner = function () { const r = close0.apply(this, arguments); if (opener && opener.focus) { opener.focus({ preventScroll: true }); opener = null; } return r; };
    document.addEventListener('keydown', e => {
      if (!overlay.classList.contains('visible')) return;
      if (e.key === 'Escape') { e.preventDefault(); window.closeQRScanner(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus({ preventScroll: true }); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus({ preventScroll: true }); }
    });
  });
})();
