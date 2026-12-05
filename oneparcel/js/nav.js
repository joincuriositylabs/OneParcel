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
