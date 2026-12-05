// Motion layer: page loader exit, scroll progress, scroll reveal, back to top, soft page change.
(function () {
  'use strict';
  var root = document.documentElement;
  var loader = document.getElementById('opLoader');
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('motion-paused'); } catch (e) {}
  var seen = false;
  try { seen = sessionStorage.getItem('op_seen') === '1'; sessionStorage.setItem('op_seen', '1'); } catch (e) {}

  // ── 1. loader: draws the OP mark, leaves once the page is ready (shorter after the first page of a visit)
  var started = performance.now();
  var MIN = reduce ? 0 : (seen ? 650 : 1500);   // long enough for the whole animation to play, every time
  if (seen && loader) loader.classList.add('quick');   // later pages of a visit play the same animation, just faster
  var hidden = false;
  function hideLoader() {
    if (hidden || !loader) return;
    hidden = true;
    var wait = Math.max(0, MIN - (performance.now() - started));
    setTimeout(function () {
      loader.classList.add('out');
      root.classList.add('is-ready');
      setTimeout(function () { if (loader && loader.parentNode) loader.parentNode.removeChild(loader); }, 700);
    }, wait);
  }
  // Don't wait for the window 'load' event (images and other files make it take anywhere from instant to many seconds):
  // the page is ready once it is parsed and its fonts are in, and the loader never stays longer than MAX.
  var MAX = 2200;
  function whenReady() {
    var fonts = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    fonts.then(hideLoader, hideLoader);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', whenReady); else whenReady();
  setTimeout(hideLoader, MAX);

  // ── 2. scroll progress + back to top
  var bar = document.createElement('div'); bar.className = 'op-progress'; bar.setAttribute('aria-hidden', 'true');
  var top = document.createElement('button'); top.type = 'button'; top.className = 'op-top'; top.setAttribute('aria-label', 'Back to top');
  top.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10l5-5 5 5"/></svg>';
  document.body.appendChild(bar); document.body.appendChild(top);
  top.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    var awb = document.getElementById('awb');          // tracker page: land in the number field
    if (awb) setTimeout(function () { try { awb.focus({ preventScroll: true }); } catch (e) { awb.focus(); } }, 600);
  });
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var h = root.scrollHeight - window.innerHeight;
      var y = window.pageYOffset || root.scrollTop || 0;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')';
      top.classList.toggle('show', y > 700);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  // ── 3. scroll reveal (only things below the fold; the first screen never waits)
  var SEL = '.stat, section.land-section > *, section.features > .sector, .features-grid > *, .land-cta-in, .support-head, .support-card, .table-wrap, .legal h3, footer .labs-card';
  function setupReveal() {
    if (reduce || !('IntersectionObserver' in window)) return;
    var els = Array.prototype.slice.call(document.querySelectorAll(SEL));
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    els.forEach(function (el, i) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) return;            // already on the first screen
      var sib = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty('--rv-d', Math.min(sib, 5) * 0.07 + 's');
      el.classList.add('rv');
      io.observe(el);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupReveal); else setupReveal();

  // ── 4. soft page change: short fade before leaving to another page of the site
  if (!reduce) {
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
      if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
      e.preventDefault();
      document.body.classList.add('op-leaving');
      setTimeout(function () { location.href = a.href; }, 170);
    });
    window.addEventListener('pageshow', function (ev) { if (ev.persisted) document.body.classList.remove('op-leaving'); });
  }
})();
