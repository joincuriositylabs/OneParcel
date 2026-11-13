// Courier list, built from couriers.js so new couriers show up automatically
(function buildLedger() {
  const wrap = document.getElementById('ledger');
  const chevron = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="5,3 9,7 5,11"/></svg>';
  wrap.innerHTML = Object.entries(couriers).map(([key, c], n) => {
    let site = '';
    try { site = new URL(c.url('x')).hostname.replace(/^www\./, ''); } catch {}
    return `<a class="ledger-row" href="track?courier=${key}" style="--c:${c.hex};">
      <span class="ledger-pos">P${n + 1}</span>
      <span class="ledger-dot"></span>
      <span class="ledger-name">${c.name}</span>
      <span class="ledger-site">${site}</span>
      ${chevron}
    </a>`;
  }).join('');
})();

// Hero: the highlighted word and the accent colour move through each courier.
// Set CYCLE to false to keep the headline still.
(function cycleHero() {
  const CYCLE = true;
  const HOLD = 5000;   // ms each courier stays (raise it to slow the changes down)
  const word = document.getElementById('heroAccent');
  const glows = [...document.querySelectorAll('.glow-layer')];
  // Ordered by colour (blue, purple, red, orange, yellow, tan, green), so each change is a small step
  const ORDER = ['bluedart', 'fedex', 'valmo', 'picoxpress', 'delhivery', 'indiapost', 'aramex', 'xpressbees', 'amazon', 'dhl', 'ups', 'ekart', 'shadowfax', 'shiprocket'];
  const keys = ORDER.filter(k => couriers[k]).concat(Object.keys(couriers).filter(k => !ORDER.includes(k)));
  const root = document.documentElement;
  let i = 0;
  let currentHex = null;
  let activeGlow = 0;

  // dark text on light colours (DHL yellow, Amazon orange), white text on the rest
  function textOn(hex) {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) > 0.3 ? '#111' : '#fff';
  }

  function setColours(cfg, first) {
    root.style.setProperty('--accent-color', cfg.hex);
    root.style.setProperty('--on-accent',    textOn(cfg.hex));
    root.style.setProperty('--tag-bg',       cfg.tagBg);
    root.style.setProperty('--tag-border',   cfg.tagBorder);
    root.style.setProperty('--tag-color',    cfg.tagColor);
    if (first) {
      glows[0].style.setProperty('--c', cfg.glow);
    } else {
      // fade the other layer in (already in the new colour) while the current one fades out
      const next = glows[1 - activeGlow];
      next.style.setProperty('--c', cfg.glow);
      next.classList.add('on');
      glows[activeGlow].classList.remove('on');
      activeGlow = 1 - activeGlow;
    }
  }

  // The headline font is wider than the fallback, so measure each name and shrink it if needed
  function fitWord(el) {
    el.style.fontSize = '';
    const hero = word.closest('.hero-copy') || word.closest('.hero');
    const cs = getComputedStyle(hero);
    const avail = hero.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const w = el.getBoundingClientRect().width;
    if (w > avail) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * avail / w * 0.97) + 'px';
  }
  // the two fixed lines ("Track your", "Shipment") must also fit their column, whatever the font
  function fitLines() {
    const h1 = word.closest('h1'), box = word.closest('.hero-copy') || word.closest('.hero');
    h1.style.fontSize = '';
    const cs = getComputedStyle(box);
    const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const widest = Math.max(...[...h1.children].filter(el => el.tagName === 'SPAN' && el !== word).map(el => el.getBoundingClientRect().width));
    if (widest > avail) h1.style.fontSize = (parseFloat(getComputedStyle(h1).fontSize) * avail / widest * 0.97) + 'px';
  }
  function fitAll() { fitLines(); word.querySelectorAll('.word').forEach(fitWord); }
  window.addEventListener('resize', fitAll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);

  function makeWord(text) {
    const el = document.createElement('span');
    el.className = 'word';
    el.textContent = text;
    return el;
  }

  function markBoard(cfg) {
    const key = Object.keys(couriers).find(k => couriers[k] === cfg);
    document.querySelectorAll('.board-row').forEach(r => r.classList.toggle('active', r.dataset.key === key));
  }

  function show(cfg, animate) {
    markBoard(cfg);
    const next = makeWord(cfg.name);
    const prev = word.querySelector('.word:not(.leave)');
    setColours(cfg, !animate);

    if (!animate || !prev) {
      word.replaceChildren(next);
      fitWord(next);
      currentHex = cfg.hex;
      return;
    }

    next.classList.add('enter');
    word.appendChild(next);
    fitWord(next);
    prev.style.color = currentHex;   // the leaving name keeps its own colour
    currentHex = cfg.hex;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      prev.classList.add('leave');
      next.classList.remove('enter');
    }));
    setTimeout(() => prev.remove(), 1100);
  }

  if (!CYCLE || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const still = () => { word.replaceChildren(makeWord(t('courierWord'))); fitAll(); };
    still();
    onLangChange(still);
    return;
  }

  show(couriers[keys[0]], false);
  setInterval(() => {
    if (document.hidden) return;
    i = (i + 1) % keys.length;
    show(couriers[keys[i]], true);
  }, HOLD);
})();

// The timing board in the hero and the ticker under it: both built from couriers.js
(function buildBoardAndTicker() {
  const list = document.getElementById('boardList');
  const track = document.getElementById('tickerTrack');
  const entries = Object.entries(couriers);
  const code = n => n.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase();

  function board() {
    if (!list) return;
    const cur = ((document.querySelector('#heroAccent .word:not(.leave)') || {}).textContent || '').trim();
    list.innerHTML = entries.map(([key, c], i) =>
      `<li class="board-row${c.name === cur ? ' active' : ''}" data-key="${key}" style="--c:${c.hex}"><span class="bp">${i + 1}</span><span class="bbar"></span>` +
      `<span class="bcode">${code(c.name)}</span><span class="bname">${c.name}</span><span class="bstat">${t('boardReady')}</span></li>`
    ).join('');
  }
  board();
  onLangChange(() => list && list.querySelectorAll('.bstat').forEach(el => { el.textContent = t('boardReady'); }));

  if (track) {
    const item = ([, c]) => `<span class="tick" style="--c:${c.hex}"><i></i>${c.name}</span>`;
    const run = entries.map(item).join('');
    track.innerHTML = run + run;                 // twice, so the loop has no gap
  }
  const n = document.getElementById('statCouriers');
  if (n) n.dataset.count = entries.length;
})();

// Telemetry numbers count up when they scroll into view
(function counters() {
  const els = [...document.querySelectorAll('.stat b[data-count]')];
  if (!els.length) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show = (el, v) => { el.textContent = v; };
  els.forEach(el => show(el, el.dataset.count));          // correct number even without animation
  if (still || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const to = +e.target.dataset.count, t0 = performance.now(), dur = 900;
    (function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      show(e.target, Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }), { threshold: 0.6 });
  els.forEach(el => { show(el, 0); io.observe(el); });
})();

// Reveal feature cards on scroll
(function reveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.feat-card').forEach(el => observer.observe(el));
})();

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
  window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();

// Features heading: keep each sentence on one line, whatever font the device uses
(function fitFeaturesTitle() {
  const h2 = document.querySelector('.features-title');
  if (!h2) return;
  const lines = [...h2.querySelectorAll('.h2-line')];

  function fit() {
    h2.style.fontSize = '';
    const avail = h2.clientWidth;
    const widest = Math.max(...lines.map(l => l.getBoundingClientRect().width));
    if (widest > avail) h2.style.fontSize = (parseFloat(getComputedStyle(h2).fontSize) * avail / widest * 0.98) + 'px';
  }

  fit();
  window.addEventListener('resize', fit);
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
