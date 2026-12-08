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
