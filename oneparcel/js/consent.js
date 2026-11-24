// Analytics consent. Vercel Web Analytics is the only analytics on the site and it is OFF until the visitor says yes.
// It sets no cookies. The choice is saved in this browser (localStorage key "op_consent") so we do not ask again.
// "Do Not Track" and "Global Privacy Control" signals are treated as a "no". "Privacy settings" in the footer reopens the choice.
(function () {
  const KEY = 'op_consent';
  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && typeof v.analytics === 'boolean' ? v : null; } catch { return null; } };
  const save = analytics => { try { localStorage.setItem(KEY, JSON.stringify({ analytics, t: Date.now(), v: 1 })); } catch {} };
  const browserSaysNo = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1';

  let loaded = false;
  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    const s = document.createElement('script');
    s.defer = true;
    s.src = '/_vercel/insights/script.js';
    document.head.appendChild(s);
  }

  let box = null;
  function build() {
    box = document.createElement('div');
    box.className = 'consent';
    box.id = 'opConsent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-labelledby', 'opConsentTitle');
    box.hidden = true;
    box.tabIndex = -1;
    box.innerHTML =
      '<div class="consent-in">' +
        '<p class="consent-title" id="opConsentTitle"></p>' +
        '<p class="consent-text" id="opConsentText"></p>' +
        '<div class="consent-actions">' +
          '<button type="button" class="consent-btn" id="opConsentAllow"></button>' +
          '<button type="button" class="consent-btn" id="opConsentDeny"></button>' +
          '<a class="consent-link" id="opConsentLink" href="cookies"></a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(box);
    box.querySelector('#opConsentAllow').addEventListener('click', () => decide(true));
    box.querySelector('#opConsentDeny').addEventListener('click', () => decide(false));
    box.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
    text();
  }
  function text() {
    if (!box) return;
    box.querySelector('#opConsentTitle').textContent = t('consentTitle');
    box.querySelector('#opConsentText').textContent = t('consentText');
    box.querySelector('#opConsentAllow').textContent = t('consentAllow');
    box.querySelector('#opConsentDeny').textContent = t('consentDeny');
    box.querySelector('#opConsentLink').textContent = t('consentLink');
  }
  function show(focus) {
    if (!box) build();
    box.hidden = false;
    if (focus) box.focus({ preventScroll: true });
  }
  function hide() { if (box) box.hidden = true; }
  function decide(yes) {
    save(yes);
    hide();
    if (yes) loadAnalytics();
    const opener = document.getElementById('opPrivacyBtn');
    if (opener && document.activeElement && box && box.contains(document.activeElement)) opener.focus({ preventScroll: true });
  }

  const saved = read();
  if (browserSaysNo()) { /* the browser already said no: no banner, no analytics */ }
  else if (saved) { if (saved.analytics) loadAnalytics(); }
  else show(false);

  document.addEventListener('click', e => {
    if (e.target.closest('#opPrivacyBtn')) { show(true); }
  });
  if (typeof onLangChange === 'function') onLangChange(text);
  window.opConsent = { open: () => show(true), granted: () => (read() || {}).analytics === true };
})();
