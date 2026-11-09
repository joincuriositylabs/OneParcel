// Support page: pick an amount, then pay with a UPI app (phones) or by scanning the QR code / copying the UPI ID.
// iPhone: Safari ignores the generic upi:// link, so the pay button shows a list of apps (GPay, PhonePe, Paytm, BHIM, CRED, other) that each open with their own link.
(function () {
  const UPI_ID = 'stausique@sbi';
  const PAYEE = 'Tausique';
  const NOTE = 'OneParcel support';
  const MAX_AMOUNT = 100000;

  const amountBtns = [...document.querySelectorAll('.amount')];
  const customInput = document.getElementById('customAmt');
  const errEl = document.getElementById('amtErr');
  const payBtn = document.getElementById('payBtn');
  const payLabel = document.getElementById('payLabel');
  const hintEl = document.getElementById('payHint');
  const qrBox = document.getElementById('qrBox');
  const qrCaption = document.getElementById('qrCaption');
  const copyBtn = document.getElementById('copyBtn');
  const pickerEl = document.getElementById('appPicker');
  const pickerNote = document.getElementById('appPickerNote');
  const pickerGrid = document.getElementById('appPickerGrid');

  let amount = 0;          // 0 means nothing valid chosen yet
  let hint = null;         // which hint is showing: 'desktop' | 'noapp' | 'iosnoapp' | 'inapp' | null
  let pickerOpen = false;  // iPhone: the UPI app list under the pay button
  let copiedTimer = null;

  const isPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

  // iPhone / iPad. Safari on iOS ignores the generic upi:// link, so each app gets its own link.
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

  // Opened from inside Instagram, Facebook, WhatsApp, etc.: these in-app browsers block app links.
  const inAppBrowser = /FBAN|FBAV|Instagram|Line\/|Snapchat|Twitter|LinkedInApp|GSA\//i.test(navigator.userAgent);

  const fmt = n => Number(n).toLocaleString('en-IN');

  // The query part every UPI app understands
  function upiQuery(amt) {
    let q = `pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE)}&cu=INR&tn=${encodeURIComponent(NOTE)}`;
    if (amt) q += `&am=${Number(amt).toFixed(2)}`;
    return q;
  }

  function upiLink(amt) { return `upi://pay?${upiQuery(amt)}`; }

  // Each app's own scheme (these are what actually open the app on iOS)
  const IOS_APPS = [
    { id: 'gpay',    name: 'Google Pay', color: '#4285F4', link: q => `gpay://upi/pay?${q}` },
    { id: 'phonepe', name: 'PhonePe',    color: '#5F259F', link: q => `phonepe://pay?${q}` },
    { id: 'paytm',   name: 'Paytm',      color: '#00B9F1', link: q => `paytmmp://pay?${q}` },
    { id: 'bhim',    name: 'BHIM',       color: '#F47216', link: q => `bhim://upi/pay?${q}` },
    { id: 'cred',    name: 'CRED',       color: '#6B6B7A', link: q => `credpay://upi/pay?${q}` },
    { id: 'other',   nameKey: 'supOtherApp', color: '#10B981', link: q => `upi://pay?${q}` },
  ];

  function render() {
    // pay button
    payBtn.disabled = !amount;
    payLabel.textContent = amount ? t('supPay', { amt: fmt(amount) }) : t('supChoose');

    // QR code carries the amount once one is chosen
    qrBox.innerHTML = QrGen.toSvg(upiLink(amount), 176);
    qrCaption.textContent = amount ? t('supScanAmt', { amt: fmt(amount) }) : t('supScan');

    // hint under the button
    if (hint) {
      const key = { desktop: 'supDesktop', noapp: 'supNoApp', iosnoapp: 'supIosNoApp', inapp: 'supIosNoApp' }[hint];
      hintEl.textContent = t(key, { amt: amount ? fmt(amount) : '' });
      hintEl.hidden = false;
    } else {
      hintEl.hidden = true;
    }

    // iPhone: one tappable link per UPI app, each carrying the chosen amount
    if (pickerEl) {
      pickerEl.hidden = !(isIOS && pickerOpen && amount);
      if (!pickerEl.hidden) {
        pickerNote.textContent = t('supPickNote', { amt: fmt(amount) });
        const q = upiQuery(amount);
        pickerGrid.innerHTML = IOS_APPS.map(a =>
          `<a class="app-tile" href="${a.link(q)}" data-app="${a.id}" rel="noopener" style="--app:${a.color}">` +
          `<span class="app-dot" aria-hidden="true"></span><span>${a.name || t(a.nameKey)}</span></a>`
        ).join('');
      }
    }

    copyBtn.textContent = copiedTimer ? t('supCopied') : t('supCopy');
  }

  function setAmount(n, fromPreset) {
    amount = n;
    amountBtns.forEach(b => {
      const on = fromPreset && Number(b.dataset.amount) === n;
      b.classList.toggle('selected', on);
      b.setAttribute('aria-pressed', String(on));
    });
    hint = null;
    render();
  }

  amountBtns.forEach(b => b.addEventListener('click', () => {
    customInput.value = '';
    errEl.textContent = '';
    setAmount(Number(b.dataset.amount), true);
  }));

  customInput.addEventListener('input', () => {
    const raw = customInput.value.trim();
    amountBtns.forEach(b => { b.classList.remove('selected'); b.setAttribute('aria-pressed', 'false'); });
    if (!raw) { errEl.textContent = ''; setAmount(0, false); return; }
    const n = Number(raw);
    if (!Number.isInteger(n) || n < 1 || n > MAX_AMOUNT) {
      errEl.textContent = t('supErr');
      setAmount(0, false);
      return;
    }
    errEl.textContent = '';
    setAmount(n, false);
  });

  // After tapping a link: if this page is still in front a moment later, the app did not take over
  function watchForAppOpen(failHint) {
    let left = false;
    const onHide = () => { if (document.hidden) left = true; };
    const onLeave = () => { left = true; };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', onLeave, { once: true });
    window.addEventListener('blur', onLeave, { once: true });
    setTimeout(() => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', onLeave);
      window.removeEventListener('blur', onLeave);
      if (!left && !document.hidden) { hint = failHint; render(); }
    }, 2200);
  }

  payBtn.addEventListener('click', () => {
    if (!amount) return;
    if (!isPhone) {              // UPI links only open on phones: point to the QR code instead
      hint = 'desktop';
      render();
      qrBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (isIOS) {                 // iPhone: show the app list; each tile opens its own app
      pickerOpen = !pickerOpen;
      hint = (pickerOpen && inAppBrowser) ? 'inapp' : null;
      render();
      if (pickerOpen) pickerEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    // Android: the standard UPI link lets the phone offer every installed UPI app
    watchForAppOpen('noapp');
    window.location.href = upiLink(amount);
  });

  // iPhone: a tile was tapped (the browser follows its link itself, a real tap is what iOS needs)
  if (pickerGrid) pickerGrid.addEventListener('click', e => {
    if (e.target.closest('.app-tile')) watchForAppOpen('iosnoapp');
  });

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
    } catch {
      const r = document.createRange();
      r.selectNodeContents(document.getElementById('upiId'));
      const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      try { document.execCommand('copy'); } catch {}
    }
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => { copiedTimer = null; render(); }, 1800);
    render();
  });

  document.getElementById('upiId').textContent = UPI_ID;
  onLangChange(render);
  render();
})();
