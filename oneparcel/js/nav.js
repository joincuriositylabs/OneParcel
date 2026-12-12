// Header behaviour shared by every page (js/nav.js): the same header on every screen size, on every page.

// Header: identical on every screen. If the row is wider than the screen,
// scale the whole row down together instead of dropping anything.
(function fitHeader() {
  const nav   = document.querySelector('nav');
  const logo  = nav.querySelector('.nav-logo');
  const right = nav.querySelector('.nav-right');

  const links = right.querySelector('.nav-links');
  const cta   = right.querySelector('.nav-cta');
  const ghost = right.querySelector('.nav-cta-ghost');

  function fit() {
    logo.style.zoom = right.style.zoom = links.style.zoom = cta.style.zoom = '';
    const cs    = getComputedStyle(nav);
    const avail = nav.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 8;
    const phone = ghost && getComputedStyle(ghost).display !== 'none';

    if (!phone) {
      // wider screens: shrink the whole row if it ever gets too wide
      const need = logo.offsetWidth + right.offsetWidth;
      if (need > avail) logo.style.zoom = right.style.zoom = Math.max(0.6, avail / need);
      return;
    }

    // phones: the links and the button take turns, so reserve room for whichever is wider
    const linksNat = [...links.children].reduce((n, a) => n + a.offsetWidth, 0);
    const ctaNat   = ghost.offsetWidth + parseFloat(getComputedStyle(ghost).marginLeft || 0);
    const showing  = links.offsetWidth + cta.offsetWidth + parseFloat(getComputedStyle(cta).marginLeft || 0);
    const fixed    = right.offsetWidth - showing;          // language button + theme toggle (never scaled)
    const text     = logo.offsetWidth + Math.max(linksNat, ctaNat);

    // the open width of each, so the links and the button trade space exactly while they swap
    nav.style.setProperty('--links-w', Math.ceil(linksNat) + 2 + 'px');
    nav.style.setProperty('--cta-w', Math.ceil(ghost.offsetWidth) + 2 + 'px');   // widths include padding on this site

    // the header keeps the sizes set in the stylesheet; only if a screen is too narrow do the text parts shrink
    if (fixed + text > avail) {
      const z = Math.max(0.6, (avail - fixed) / text);
      logo.style.zoom = links.style.zoom = cta.style.zoom = z;
    }
  }

  fit();
  // Scrolling on a phone fires "resize" whenever the browser bar slides away; only a real width change needs a refit
  let lastW = window.innerWidth, queued = false;
  window.addEventListener('resize', () => {
    if (window.innerWidth === lastW || queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; lastW = window.innerWidth; fit(); });
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();

// Phones: the header's "Track a parcel" button stays hidden at the top of the page
// and fades in after about two or three lines of scrolling (CSS applies this on small screens only).
(function ctaOnScroll() {
  const root = document.documentElement;
  const SHOW = 60;   // px scrolled before the button appears
  const HIDE = 30;   // px at which it hides again (a gap, so it doesn't flicker near the limit)
  let waiting = false;

  function update() {
    waiting = false;
    const y = window.scrollY || root.scrollTop || 0;
    const atTop = root.classList.contains('at-top');
    if (atTop && y > SHOW) root.classList.remove('at-top');
    else if (!atTop && y < HIDE) root.classList.add('at-top');
  }

  root.classList.add('at-top');
  update();   // also handles a page that opens already scrolled (refresh, back button)
  window.addEventListener('scroll', () => {
    if (!waiting) { waiting = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('pageshow', update);
})();

/* ═══ Refer a friend (footer button + window.opRefer) ═══ */
// Refer a friend: phones and tablets open the device share sheet; desktop copies the link.
// window.opRefer() does the sharing and says what happened ('shared' | 'copied' | 'cancel' | 'fail'); the footer button and the after-tracking prompt both use it.
(function () {
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;left:-9999px';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    return ok;
  }

  window.opRefer = async function () {
    const url = location.origin + '/?ref=friend';
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ title: 'OneParcel', text: t('referText'), url }); return 'shared'; }
      catch (e) { if (e && e.name === 'AbortError') return 'cancel'; }   // any other failure falls through to copying
    }
    if (await copy(url)) return 'copied';
    window.prompt(t('footRefer'), url);
    return 'fail';
  };

  const btn = document.getElementById('referBtn');
  if (!btn) return;
  let timer;
  btn.addEventListener('click', async () => {
    if ((await window.opRefer()) !== 'copied') return;
    btn.textContent = t('referCopied');
    clearTimeout(timer);
    timer = setTimeout(() => { btn.textContent = t('footRefer'); }, 2200);
  });
})();

/* ═══ after-tracking feedback / refer card ═══ */
// After a courier's page has been opened (any Track button, Recent, quick track, auto-detect), a small card asks for feedback
// and offers "Refer a friend". It shows once, waits until the person is back on this tab, and then stays away for a while:
// 7 days if closed, 30 days if used. The only thing saved is that date (localStorage key op_ask).
(function () {
  const KEY = 'op_ask', DAY = 864e5;
  const FEEDBACK = 'https://feedbackcuriositylabs.vercel.app/?tool=oneparcel';
  let shown = false, card = null;

  const due = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return !(v && v.next > Date.now()); } catch { return true; } };
  const snooze = days => { try { localStorage.setItem(KEY, JSON.stringify({ next: Date.now() + days * DAY })); } catch {} };

  function hide(days) {
    snooze(days);
    if (!card) return;
    card.classList.remove('on');
    const c = card; card = null;
    setTimeout(() => c.remove(), 250);
    document.removeEventListener('keydown', onKey);
  }
  function onKey(e) { if (e.key === 'Escape') hide(7); }

  function show() {
    if (card || shown) return;
    const banner = document.getElementById('opConsentTitle');
    if (banner && banner.offsetParent !== null) return;   // the privacy question is still open: ask later
    shown = true;
    card = document.createElement('div');
    card.className = 'ask'; card.id = 'opAsk'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'false'); card.setAttribute('aria-labelledby', 'opAskTitle');
    card.innerHTML =
      '<button type="button" class="ask-x" aria-label=""></button>' +
      '<p class="ask-title" id="opAskTitle"></p><p class="ask-text"></p>' +
      '<div class="ask-actions"><a class="ask-btn ask-primary" target="_blank" rel="noopener noreferrer"></a><button type="button" class="ask-btn ask-refer"></button></div>';
    const q = s => card.querySelector(s);
    q('.ask-x').setAttribute('aria-label', t('askClose')); q('.ask-x').textContent = '×';
    q('.ask-title').textContent = t('askTitle'); q('.ask-text').textContent = t('askText');
    const fb = q('.ask-primary'); fb.href = FEEDBACK; fb.textContent = t('askFeedback');
    const rf = q('.ask-refer'); rf.textContent = t('footRefer');
    q('.ask-x').addEventListener('click', () => hide(7));
    fb.addEventListener('click', () => hide(30));
    rf.addEventListener('click', async () => {
      const r = await window.opRefer();
      if (r === 'shared') hide(30);
      else if (r === 'copied') { rf.textContent = t('referCopied'); setTimeout(() => hide(30), 1400); }
    });
    document.body.appendChild(card);
    requestAnimationFrame(() => requestAnimationFrame(() => card && card.classList.add('on')));
    document.addEventListener('keydown', onKey);
  }

  function arm() {
    if (shown || card || !due()) return;
    setTimeout(() => {
      if (!document.hidden) return show();
      const onBack = () => { if (!document.hidden) { document.removeEventListener('visibilitychange', onBack); setTimeout(show, 600); } };
      document.addEventListener('visibilitychange', onBack);   // the courier opened in a new tab: wait until they come back
    }, 1200);
  }

  // every link out to a courier carries utm_source=oneparcel..., which is how they are recognised here
  const open0 = window.open;
  window.open = function (u) {
    const w = open0.apply(this, arguments);
    try { if (typeof u === 'string' && /[?&]utm_source=oneparcel/.test(u)) arm(); } catch {}
    return w;
  };
})();
