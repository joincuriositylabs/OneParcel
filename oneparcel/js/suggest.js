// Suggestions form: sends to Web3Forms (https://web3forms.com). The access key is a public key by design;
// it only lets people send messages to your inbox, nothing else.
const WEB3FORMS_KEY = '89d0e667-f50d-4d9f-8b62-46660c940128';

(function () {
  const form = document.getElementById('form');
  const submitBtn = form.querySelector('button[type="submit"]');
  const statusEl = document.getElementById('sugStatus');
  const msgEl = document.getElementById('sugMessage');
  const emailEl = document.getElementById('sugEmail');
  const countEl = document.getElementById('sugCount');
  let status = null;                       // { kind: 'ok' | 'err', key, extra }

  function renderStatus() {
    if (!status) { statusEl.hidden = true; statusEl.textContent = ''; return; }
    statusEl.className = 'sug-status ' + status.kind;
    statusEl.textContent = t(status.key) + (status.extra || '');
    statusEl.hidden = false;
  }
  function setStatus(kind, key, extra) { status = { kind, key, extra }; renderStatus(); }
  function clearStatus() { status = null; renderStatus(); }
  function updateCount() { countEl.textContent = msgEl.value.length + ' / 2000'; }

  msgEl.addEventListener('input', () => { updateCount(); if (status && status.kind === 'err') clearStatus(); });
  document.getElementById('sugConsent').addEventListener('change', () => { document.getElementById('sugConsent').removeAttribute('aria-invalid'); if (status && status.kind === 'err') clearStatus(); });
  emailEl.addEventListener('input', () => { if (status && status.kind === 'err') clearStatus(); });
  onLangChange(renderStatus);              // keep the message in the visitor's language

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.elements.botcheck && form.elements.botcheck.checked) return;      // spam trap

    if (msgEl.value.trim().length < 5) { setStatus('err', 'sugShort'); msgEl.focus(); return; }
    const email = emailEl.value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus('err', 'sugBadEmail'); emailEl.focus(); return; }

    const consentEl = document.getElementById('sugConsent');
    if (!consentEl.checked) { consentEl.setAttribute('aria-invalid', 'true'); setStatus('err', 'sugConsentErr'); consentEl.focus(); return; }
    consentEl.removeAttribute('aria-invalid');

    const formData = new FormData(form);
    formData.append('access_key', WEB3FORMS_KEY);

    clearStatus();
    submitBtn.textContent = t('sugSending');
    submitBtn.disabled = true;

    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData });
      const data = await response.json();

      if (response.ok && data.success !== false) {
        setStatus('ok', 'sugOk');
        form.reset();
        updateCount();
      } else {
        setStatus('err', 'sugErr', data.message || '');
      }
    } catch (error) {
      setStatus('err', 'sugNet');
    } finally {
      submitBtn.textContent = t('sugSend');
      submitBtn.disabled = false;
    }
  });

  updateCount();
})();
