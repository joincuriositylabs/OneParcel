// Refer a friend: phones and tablets open the device share sheet; desktop copies the link.
// window.opRefer() does the sharing and says what happened ('shared' | 'copied' | 'cancel' | 'fail'); the footer button and the after-tracking prompt both use it.
(function () {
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

  window.opRefer = async function () {
    const url = location.origin + '/?ref=friend';
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ title: 'OneParcel', text: t('referText'), url }); return 'shared'; }
      catch (e) { if (e && e.name === 'AbortError') return 'cancel'; }   // any other failure falls through to copying
    }
    if (await copy(url)) return 'copied';
    window.prompt(t('footRefer'), url);
    return 'fail';
  };

  const btn = document.getElementById('referBtn');
  if (!btn) return;
  let timer;
  btn.addEventListener('click', async () => {
    if ((await window.opRefer()) !== 'copied') return;
    btn.textContent = t('referCopied');
    clearTimeout(timer);
    timer = setTimeout(() => { btn.textContent = t('footRefer'); }, 2200);
  });
})();
