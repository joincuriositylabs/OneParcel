let activeCourier = 'bluedart';
let hasCourier = false;   // false until the visitor picks a courier

const input    = document.getElementById('awb');
const err      = document.getElementById('err');
const clearBtn = document.getElementById('clearBtn');
const pasteBtn = document.getElementById('pasteBtn');

// ── INPUT EVENTS ──
input.addEventListener('input', () => {
  err.textContent = '';
  clearBtn.style.display = input.value ? 'flex' : 'none';
  pasteBtn.style.display  = input.value ? 'none' : 'flex';
});

input.addEventListener('keydown', e => { if (e.key === 'Enter') track(); });

// ── PASTE FROM CLIPBOARD ──
async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText();
    if (text.trim()) {
      input.value = text.trim();
      clearBtn.style.display = 'flex';
      pasteBtn.style.display = 'none';
      err.textContent = '';
      input.focus();
    }
  } catch { input.focus(); }
}

// ── CLEAR INPUT ──
function clearInput() {
  input.value = '';
  clearBtn.style.display = 'none';
  pasteBtn.style.display = 'flex';
  input.focus();
  err.textContent = '';
}

// ── BACKGROUND GLOW: the old and new colour cross-fade (two layers, opacity only) ──
const glowLayers = [...document.querySelectorAll('.glow-layer')];
let glowActive = 0;
let glowColour = null;
function setGlow(color) {
  if (!glowLayers.length || color === glowColour) return;
  if (glowColour === null) {
    glowLayers[glowActive].style.setProperty('--c', color);   // first colour: no fade
  } else {
    const next = glowLayers[1 - glowActive];
    next.style.setProperty('--c', color);
    next.classList.add('on');
    glowLayers[glowActive].classList.remove('on');
    glowActive = 1 - glowActive;
  }
  glowColour = color;
}

// ── SELECT COURIER ──
function selectCourier(c, preserveInput = false) {
  activeCourier = c;
  hasCourier = true;
  const cfg = couriers[c];
  const root = document.documentElement;

  root.style.setProperty('--accent-color',       cfg.hex);
  setGlow(cfg.glow);
  root.style.setProperty('--tag-bg',             cfg.tagBg);
  root.style.setProperty('--tag-border',         cfg.tagBorder);
  setAccentVars(root, cfg);
  root.style.setProperty('--btn-active-border',  cfg.btnActiveBorder);
  root.style.setProperty('--btn-active-bg',      cfg.btnActiveBg);
  root.style.setProperty('--input-focus-border', cfg.inputFocusBorder);
  root.style.setProperty('--input-focus-shadow', cfg.inputFocusShadow);
  root.style.setProperty('--card-border-color',  cfg.cardBorder);

  document.getElementById('tagText').textContent   = cfg.name;
  document.getElementById('heroAccent').textContent = cfg.name;
  document.getElementById('heroSub').textContent   = t(cfg.i18n.sub, { name: cfg.name });
  document.getElementById('chipLabel').textContent  = cfg.name;
  document.getElementById('inputLabel').textContent = t(cfg.i18n.label);
  document.getElementById('btnLabel').textContent   = t(cfg.i18n.btn, { name: cfg.name });

  const inp = document.getElementById('awb');
  inp.placeholder = cfg.redirectOnly ? t('scanPlaceholder') : t('eg', { x: cfg.placeholder.replace(/^e\.g\.\s*/, '') });
  inp.readOnly = !!cfg.redirectOnly;   // these couriers: the number can only come from the scanner
  if (!preserveInput) {
    inp.value = '';
    clearBtn.style.display = 'none';
    pasteBtn.style.display = 'flex';
  }

  document.querySelectorAll('.courier-btn').forEach(btn => btn.classList.remove('active-courier'));
  document.getElementById('btn-' + c).classList.add('active-courier');

  // Restore card if it was in empty state
  document.getElementById('trackerCard').classList.remove('idle');

  // couriers that open their own website (no number box here)
  document.getElementById('trackerCard').classList.toggle('redirect-only', !!cfg.redirectOnly);
  if (cfg.redirectOnly) document.getElementById('redirectNoteText').textContent = t(cfg.note, { name: cfg.name });

  // courier-specific notices (shown only for that courier)
  const notices = { xpressbees: 'captchaWarning', bluedart: 'bluedartWarning', dtdc: 'dtdcWarning', shiprocket: 'shiprocketWarning' };
  Object.entries(notices).forEach(([key, id]) => {
    document.getElementById(id).style.display = (c === key) ? 'flex' : 'none';
  });

  err.textContent = '';
  fitHero();
}

function selectCourierAnimated(c, preserveInput = false) {
  const card = document.getElementById('trackerCard');
  card.style.opacity   = '0.5';
  card.style.transform = 'scale(0.98)';
  setTimeout(() => {
    selectCourier(c, preserveInput);
    card.style.opacity   = '1';
    card.style.transform = 'scale(1)';
    // one-column layout: bring the entry box into view after picking a courier
    if (!preserveInput && window.matchMedia('(max-width: 999px)').matches) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }, 150);
}

// ── BULK TRACKING ──
let isBulkMode = false;

function toggleBulk() {
  isBulkMode = !isBulkMode;
  document.getElementById('bulkSection').classList.toggle('visible', isBulkMode);
  document.getElementById('singleInputWrap').style.display = isBulkMode ? 'none' : 'block';
  document.getElementById('trackBtn').style.display        = isBulkMode ? 'none' : 'flex';
  document.getElementById('bulkToggle').style.color        = isBulkMode ? 'var(--accent-color)' : '';
}

function trackBulk() {
  const lines = document.getElementById('bulkInput').value
    .split('\n').map(l => l.trim()).filter(Boolean);
  if (!lines.length) return;
  lines.forEach(awb => {
    saveRecent(activeCourier, awb);
    window.open(couriers[activeCourier].url(awb), '_blank', 'noopener,noreferrer');
  });
  document.getElementById('bulkInput').value = '';
}

// ── COPY NUMBER (Shadowfax, India Post: scan or type the number here, copy it, paste it on their site) ──
let copiedTimer = null;

function renderCopyBtn() {
  document.getElementById('copyNumLabel').textContent = copiedTimer ? t('copiedNumber') : t('copyNumber');
  document.getElementById('copyNumBtn').classList.toggle('done', !!copiedTimer);
}

async function copyNumber() {
  const val = input.value.trim();
  if (!val) { err.textContent = t('errCopyEmpty'); input.focus(); return; }
  err.textContent = '';
  try {
    await navigator.clipboard.writeText(val);
  } catch {
    input.select();
    try { document.execCommand('copy'); } catch {}
  }
  clearTimeout(copiedTimer);
  copiedTimer = setTimeout(() => { copiedTimer = null; renderCopyBtn(); }, 1800);
  renderCopyBtn();
}

document.getElementById('copyNumBtn').addEventListener('click', copyNumber);
// tapping the empty read-only box opens the scanner
input.addEventListener('click', () => { if (input.readOnly && !input.value) openQRScanner(); });
onLangChange(renderCopyBtn);

// ── SHARE ──
// Shares a OneParcel link with the courier selected and the number filled in, not the courier's own website.
function shareLink(courier, val) {
  // the number goes after the #, which browsers never send to a server
  return location.origin + location.pathname + '?courier=' + encodeURIComponent(courier) + '#awb=' + encodeURIComponent(val);
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const ta = document.createElement('textarea');
  ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;left:-9999px';
  document.body.appendChild(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch {}
  ta.remove();
  return ok;
}

// Phones and tablets: open the device's share sheet only (WhatsApp, Messages, Mail...).
// Desktop, or any browser without a share sheet: copy the link and show "Link copied".
async function shareTracking() {
  const val = input.value.trim();
  if (!val) { err.textContent = t('errShare'); return; }
  err.textContent = '';
  const url = shareLink(activeCourier, val);
  if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
    try { await navigator.share({ title: couriers[activeCourier].name + ' · OneParcel', url }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }   // closed the sheet: do nothing; any other failure falls through to copying
  }
  if (!(await copyText(url))) { window.prompt(t('shareBtn'), url); return; }
  const copied = document.getElementById('shareCopied');
  copied.style.display = 'inline';
  setTimeout(() => { copied.style.display = 'none'; }, 2500);
}

// ── TRACK ──
function track() {
  // these couriers have no number box: the button just opens their website
  if (hasCourier && couriers[activeCourier].redirectOnly) {
    window.open(couriers[activeCourier].url(), '_blank', 'noopener,noreferrer');
    return;
  }
  const val = input.value.trim();
  if (!val) {
    err.textContent = t('errEmpty');
    input.focus();
    return;
  }
  err.textContent = '';
  if (typeof Detect !== 'undefined') Detect.learn(val, activeCourier);
  saveRecent(activeCourier, val);
  window.open(couriers[activeCourier].url(val), '_blank', 'noopener,noreferrer');
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(location.search);
  const hash = new URLSearchParams(location.hash.slice(1));
  const fromUrl = params.get('courier');   // a shared link names its courier here
  const awb = (hash.get('awb') || params.get('awb') || '').trim().slice(0, 80);
  const shared = (hash.get('share') || '').trim().slice(0, 2000);   // text shared into the installed app (see sw.js)
  if (hash.has('awb') || params.has('awb') || hash.has('share')) {   // read once, then taken out of the address bar and history
    params.delete('awb');
    try { history.replaceState(null, '', location.pathname + (params.toString() ? '?' + params : '')); } catch {}
  }
  if (fromUrl && couriers[fromUrl]) {
    selectCourier(fromUrl);
    // a shared link carries the number too: fill it in so the page opens ready to track
    if (awb) {
      input.value = awb;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  } else {
    initEmpty();
    // a number with no courier: let Auto Detection work out which courier it is
    const box = document.getElementById('autoIn');
    const text = shared || awb;
    if (text && box && typeof window.autoDetect === 'function') { box.value = text; window.autoDetect(); }
  }
});

function initEmpty() {
  const root = document.documentElement;
  root.style.setProperty('--accent-color',       '#6b6b7a');
  setGlow('rgba(100,100,120,0.06)');
  root.style.setProperty('--tag-bg',             'rgba(100,100,120,0.08)');
  root.style.setProperty('--tag-border',         'rgba(100,100,120,0.2)');
  root.style.setProperty('--accent-text-d', '#a2a2ae');
  root.style.setProperty('--accent-text-l', '#55555f');
  root.style.setProperty('--on-accent', '#ffffff');
  root.style.setProperty('--btn-active-border',  'rgba(100,100,120,0.3)');
  root.style.setProperty('--btn-active-bg',      'rgba(100,100,120,0.06)');
  root.style.setProperty('--input-focus-border', 'rgba(100,100,120,0.4)');
  root.style.setProperty('--input-focus-shadow', '0 0 0 3px rgba(100,100,120,0.08)');
  root.style.setProperty('--card-border-color',  'rgba(100,100,120,0.2)');

  hasCourier = false;
  document.getElementById('trackerCard').classList.remove('redirect-only');
  document.getElementById('awb').readOnly = false;
  document.getElementById('trackerCard').classList.add('idle');
  document.getElementById('heroAccent').textContent = t('courierWord');
  document.getElementById('tagText').textContent = t('tagBegin');
  document.getElementById('heroSub').textContent = t('subEmpty');
  document.getElementById('chipLabel').textContent = t('chipNone');
  document.getElementById('inputLabel').textContent = t('labelAwb');
  document.getElementById('awb').placeholder = t('eg', { x: '1234567890' });
  document.getElementById('btnLabel').textContent = t('btnNone');
  fitHero();
  document.querySelectorAll('.courier-btn').forEach(b => b.classList.remove('active-courier'));
}

// Switching language: redo the texts that are set from code
onLangChange(() => {
  if (hasCourier) selectCourier(activeCourier, true);
  else initEmpty();
});
