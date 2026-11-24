// Auto Detection 2.0 card: its own box, separate from the tracker below.
// Paste or scan a number, link or SMS → it lists the likely couriers (see js/detect.js).
// From there the visitor can open the courier's tracking page, or send the number to the tracker.
(function () {
  const box = document.getElementById('autoIn');
  const btn = document.getElementById('autoBtn');
  const errEl = document.getElementById('autoErr');
  const out = document.getElementById('autoResult');
  let last = null;     // { number, results, confident }

  // dark text on light courier colours (DHL yellow, Amazon orange), white on the rest
  function textOn(hex) {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) > 0.3 ? '#111' : '#fff';
  }

  function render() {
    if (!last || !last.results.length) { out.hidden = true; out.innerHTML = ''; return; }
    const rows = last.results.map((r, i) => {
      const c = couriers[r.id];
      const best = i === 0 && last.confident;
      return `<div class="auto-row${best ? ' best' : ''}" style="--dot:${c.hex};--on:${textOn(c.hex)}">` +
        `<span class="auto-name"><i></i>${esc(c.name)}${best ? `<em>${esc(t('autoBest'))}</em>` : (r.learned ? `<em>${esc(t('autoLearned'))}</em>` : '')}</span>` +
        `<span class="auto-acts">` +
        (c.redirectOnly ? '' : `<button type="button" class="auto-act main" data-track="${r.id}">${esc(t('autoTrack'))}</button>`) +
        `<button type="button" class="auto-act" data-use="${r.id}">${esc(t('autoUse'))}</button></span></div>`;
    }).join('');
    out.innerHTML = `<div class="auto-num" title="${esc(t('detCleaned'))}">${esc(last.number)}</div>` +
      (last.confident ? '' : `<div class="auto-maybe">${esc(t('detMaybe'))}</div>`) + rows;
    out.hidden = false;
  }

  window.autoDetect = function () {
    errEl.textContent = '';
    const res = Detect.analyze(box.value);
    if (!res.top) { last = null; render(); errEl.textContent = t('detNone'); return; }
    if (res.changed) box.value = res.number;     // links / SMS: keep just the number
    last = { number: res.number, results: res.results, confident: res.confident };
    render();
  };

  btn.addEventListener('click', autoDetect);
  box.addEventListener('keydown', e => { if (e.key === 'Enter') autoDetect(); });
  box.addEventListener('paste', () => setTimeout(autoDetect, 0));
  document.getElementById('autoScan').addEventListener('click', () => openQRScanner('autoIn'));
  document.getElementById('autoPaste').addEventListener('click', async () => {
    try {
      const txt = await navigator.clipboard.readText();
      if (txt.trim()) { box.value = txt.trim(); autoDetect(); }
    } catch { box.focus(); }
  });
  box.addEventListener('input', () => { if (!box.value.trim()) { last = null; errEl.textContent = ''; render(); } });

  out.addEventListener('click', e => {
    const tr = e.target.closest('[data-track]');
    const use = e.target.closest('[data-use]');
    if (tr && last) {
      Detect.learn(last.number, tr.dataset.track);
      saveRecent(tr.dataset.track, last.number);
      window.open(couriers[tr.dataset.track].url(last.number), '_blank', 'noopener,noreferrer');
    } else if (use && last) {
      Detect.learn(last.number, use.dataset.use);
      selectCourier(use.dataset.use);                // fills the tracker below with this courier and number
      const inp = document.getElementById('awb');
      if (!couriers[use.dataset.use].redirectOnly) {
        inp.value = last.number;
        document.getElementById('clearBtn').style.display = 'flex';
        document.getElementById('pasteBtn').style.display = 'none';
      }
      document.getElementById('trackerCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  onLangChange(render);
})();
