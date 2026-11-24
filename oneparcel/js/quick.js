// Landing page: the "Detect & track" box in the hero. Uses Auto Detection (js/detect.js).
// A clear match (link, courier name, unique number format) opens the courier's tracking page straight away;
// otherwise the likely couriers are listed so the visitor picks the right one.
(function () {
  const form = document.getElementById('quick');
  if (!form) return;
  const input = document.getElementById('qtIn');
  const errEl = document.getElementById('qtErr');
  const out = document.getElementById('qtResult');
  let last = null;                 // { number, results, confident }

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function open(id, number) {
    Detect.learn(number, id);
    if (couriers[id].redirectOnly) { location.href = 'track?courier=' + id; return; }
    window.open(couriers[id].url(number), '_blank', 'noopener,noreferrer');
  }

  function render() {
    if (!last || !last.results.length) { out.hidden = true; out.innerHTML = ''; return; }
    const rows = last.results.map((r, i) => {
      const c = couriers[r.id];
      const best = i === 0 && last.confident;
      const action = c.redirectOnly
        ? `<a class="qr-btn" href="track?courier=${r.id}">${esc(t('autoUse'))}</a>`
        : `<button type="button" class="qr-btn main" data-track="${r.id}">${esc(t('autoTrack'))}</button>`;
      return `<div class="qr-row${best ? ' best' : ''}" style="--c:${c.hex};--on-c:${textOn(c.hex)}">` +
        `<span class="qr-name"><i></i>${esc(c.name)}${best ? `<em>${esc(t('autoBest'))}</em>` : ''}</span>${action}</div>`;
    }).join('');
    out.innerHTML = `<div class="qr-num">${esc(last.number)}</div>` +
      (last.confident ? '' : `<div class="qr-maybe">${esc(t('detMaybe'))}</div>`) + rows;
    out.hidden = false;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    errEl.textContent = '';
    if (!input.value.trim()) { errEl.textContent = t('errEmpty'); input.focus(); return; }
    const res = Detect.analyze(input.value);
    if (!res.top) { last = null; render(); errEl.textContent = t('detNone'); return; }
    if (res.changed) input.value = res.number;          // a link or SMS: keep just the number
    last = { number: res.number, results: res.results, confident: res.confident };
    render();
    if (res.confident && !couriers[res.top.id].redirectOnly) open(res.top.id, res.number);
  });

  input.addEventListener('input', () => { errEl.textContent = ''; if (!input.value.trim()) { last = null; render(); } });
  out.addEventListener('click', e => {
    const b = e.target.closest('[data-track]');
    if (b && last) open(b.dataset.track, last.number);
  });
  onLangChange(render);
})();
