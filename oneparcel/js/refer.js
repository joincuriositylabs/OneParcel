// Footer "Refer a friend": phones and tablets open the device share sheet; desktop copies the link and says so.
(function () {
  const btn = document.getElementById('referBtn');
  if (!btn) return;

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;left:-9999px';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    return ok;
  }

  let timer;
  btn.addEventListener('click', async () => {
    const url = location.origin + '/?ref=friend';
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ title: 'OneParcel', text: t('referText'), url }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }   // closed the sheet: do nothing; any other failure falls through to copying
    }
    if (!(await copy(url))) { window.prompt(t('footRefer'), url); return; }
    btn.textContent = t('referCopied');
    clearTimeout(timer);
    timer = setTimeout(() => { btn.textContent = t('footRefer'); }, 2200);
  });
})();
