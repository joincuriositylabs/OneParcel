// Support page: pick an amount, then pay with a UPI app (phones) or by scanning the QR code / copying the UPI ID.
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

  let amount = 0;          // 0 means nothing valid chosen yet
  let hint = null;         // which hint is showing: 'desktop' | 'noapp' | null
  let copiedTimer = null;

  const isPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

  const fmt = n => Number(n).toLocaleString('en-IN');

  function upiLink(amt) {
    let url = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE)}&cu=INR&tn=${encodeURIComponent(NOTE)}`;
    if (amt) url += `&am=${Number(amt).toFixed(2)}`;
    return url;
  }

  function render() {
    // pay button
    payBtn.disabled = !amount;
    payLabel.textContent = amount ? t('supPay', { amt: fmt(amount) }) : t('supChoose');

    // QR code carries the amount once one is chosen
    qrBox.innerHTML = QrGen.toSvg(upiLink(amount), 176);
    qrCaption.textContent = amount ? t('supScanAmt', { amt: fmt(amount) }) : t('supScan');

    // hint under the button
    if (hint) {
      hintEl.textContent = t(hint === 'desktop' ? 'supDesktop' : 'supNoApp', { amt: amount ? fmt(amount) : '' });
      hintEl.hidden = false;
    } else {
      hintEl.hidden = true;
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

  payBtn.addEventListener('click', () => {
    if (!amount) return;
    if (!isPhone) {              // UPI links only open on phones: point to the QR code instead
      hint = 'desktop';
      render();
      qrBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    let left = false;
    const onHide = () => { if (document.hidden) left = true; };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', () => { left = true; }, { once: true });
    window.location.href = upiLink(amount);
    setTimeout(() => {           // nothing took over: probably no UPI app on this phone
      document.removeEventListener('visibilitychange', onHide);
      if (!left) { hint = 'noapp'; render(); }
    }, 1800);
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
