// Header behaviour shared by every page (js/nav.js): the same header on every screen size, on every page.

// Header: identical on every screen. If the row is wider than the screen,
// scale the whole row down together instead of dropping anything.
(function fitHeader() {
  const nav   = document.querySelector('nav');
  const logo  = nav.querySelector('.nav-logo');
  const right = nav.querySelector('.nav-right');

  const links = right.querySelector('.nav-links');
  const cta   = right.querySelector('.nav-cta');
  const ghost = right.querySelector('.nav-cta-ghost');

  function fit() {
    logo.style.zoom = right.style.zoom = links.style.zoom = cta.style.zoom = '';
    const cs    = getComputedStyle(nav);
    const avail = nav.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 8;
    const phone = ghost && getComputedStyle(ghost).display !== 'none';

    if (!phone) {
      // wider screens: shrink the whole row if it ever gets too wide
      const need = logo.offsetWidth + right.offsetWidth;
      if (need > avail) logo.style.zoom = right.style.zoom = Math.max(0.6, avail / need);
      return;
    }

    // phones: the links and the button take turns, so reserve room for whichever is wider
    const linksNat = [...links.children].reduce((n, a) => n + a.offsetWidth, 0);
    const ctaNat   = ghost.offsetWidth + parseFloat(getComputedStyle(ghost).marginLeft || 0);
    const showing  = links.offsetWidth + cta.offsetWidth + parseFloat(getComputedStyle(cta).marginLeft || 0);
    const fixed    = right.offsetWidth - showing;          // language button + theme toggle (never scaled)
    const text     = logo.offsetWidth + Math.max(linksNat, ctaNat);

    // the open width of each, so the links and the button trade space exactly while they swap
    nav.style.setProperty('--links-w', Math.ceil(linksNat) + 2 + 'px');
    nav.style.setProperty('--cta-w', Math.ceil(ghost.offsetWidth) + 2 + 'px');   // widths include padding on this site

    // the header keeps the sizes set in the stylesheet; only if a screen is too narrow do the text parts shrink
    if (fixed + text > avail) {
      const z = Math.max(0.6, (avail - fixed) / text);
      logo.style.zoom = links.style.zoom = cta.style.zoom = z;
    }
  }

  fit();
  // Scrolling on a phone fires "resize" whenever the browser bar slides away; only a real width change needs a refit
  let lastW = window.innerWidth, queued = false;
  window.addEventListener('resize', () => {
    if (window.innerWidth === lastW || queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; lastW = window.innerWidth; fit(); });
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();

// Phones: the header's "Track a parcel" button stays hidden at the top of the page
// and fades in after about two or three lines of scrolling (CSS applies this on small screens only).
(function ctaOnScroll() {
  const root = document.documentElement;
  const SHOW = 60;   // px scrolled before the button appears
  const HIDE = 30;   // px at which it hides again (a gap, so it doesn't flicker near the limit)
  let waiting = false;

  function update() {
    waiting = false;
    const y = window.scrollY || root.scrollTop || 0;
    const atTop = root.classList.contains('at-top');
    if (atTop && y > SHOW) root.classList.remove('at-top');
    else if (!atTop && y < HIDE) root.classList.add('at-top');
  }

  root.classList.add('at-top');
  update();   // also handles a page that opens already scrolled (refresh, back button)
  window.addEventListener('scroll', () => {
    if (!waiting) { waiting = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('pageshow', update);
})();

/* ═══ Refer a friend (footer button + window.opRefer) ═══ */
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

/* ═══ after-tracking feedback / refer card ═══ */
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

/* ═══ Easter eggs ═══
   Parcel rain: type "rain", triple-click the headline, or the Konami code · type "vroom", "chai", "party", "pit" or "namaste" · flip the theme 8 times · idle on the tracker · click the footer logo 5 times · silly tracking numbers · funny 404 · tab title when you leave.
   Nothing here is stored or sent anywhere. Animations are skipped when "Pause animations" is on or the device asks for reduced motion. */
(function () {
  const lang = () => (document.documentElement.lang || 'en').slice(0, 2);
  const say = (en, hi, bn) => ({ en, hi, bn }[lang()] || en);
  const calm = () => document.documentElement.classList.contains('motion-paused') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const typing = e => { const t = e.target; return t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName)); };

  function toast(msg) {
    let el = document.getElementById('opToast');
    if (!el) { el = document.createElement('div'); el.id = 'opToast'; el.className = 'op-toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('on');
    clearTimeout(el._h); el._h = setTimeout(() => el.classList.remove('on'), 3800);
  }
  function rain(list = ['📦'], n = 26) {
    if (calm()) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'op-rain'; s.setAttribute('aria-hidden', 'true'); s.textContent = list[Math.floor(Math.random() * list.length)];
      s.style.cssText = 'left:' + (Math.random() * 96) + 'vw;font-size:' + (22 + Math.random() * 26) + 'px;animation-duration:' + (2.2 + Math.random() * 2) + 's;animation-delay:' + (Math.random() * 1.2) + 's;--r:' + ((Math.random() < .5 ? -1 : 1) * (180 + Math.random() * 360)) + 'deg';
      document.body.appendChild(s); setTimeout(() => s.remove(), 5600);
    }
  }
  function parcelRain() {
    rain();
    toast(say("It's raining parcels! 📦 None of these are yours, sorry.", 'पार्सल की बारिश! 📦 पर इनमें से कोई आपका नहीं है।', 'পার্সেল বৃষ্টি! 📦 তবে এগুলোর একটাও আপনার না।'));
  }
  function stripe() {
    if (calm()) return;
    const s = document.createElement('div'); s.className = 'op-stripe'; s.setAttribute('aria-hidden', 'true'); document.body.appendChild(s); setTimeout(() => s.remove(), 1000);
  }

  // keyboard: Konami code and "vroom" (ignored while typing in a box)
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let seq = [], word = '';
  document.addEventListener('keydown', e => {
    if (typing(e) || e.ctrlKey || e.metaKey || e.altKey) return;
    seq.push(e.key.length === 1 ? e.key.toLowerCase() : e.key); seq = seq.slice(-KONAMI.length);
    if (seq.join() === KONAMI.join()) { seq = []; parcelRain(); }
    if (e.key.length === 1) {
      word = (word + e.key.toLowerCase()).slice(-8);
      if (word.endsWith('rain')) { word = ''; parcelRain(); }
      else if (word.endsWith('chai')) { word = ''; rain(['☕'], 14); toast(say('Chai break! ☕ Couriers keep moving, you relax.', 'चाय का समय! ☕ कूरियर चलते रहेंगे, आप आराम कीजिए।', 'চায়ের বিরতি! ☕ কুরিয়ার চলছে, আপনি জিরিয়ে নিন।')); }
      else if (word.endsWith('party')) { word = ''; rain(['🎉', '🎊', '✨'], 30); toast(say('Party time! 🎉 Parcel or no parcel.', 'पार्टी टाइम! 🎉 पार्सल आए या न आए।', 'পার্টি টাইম! 🎉 পার্সেল আসুক বা না আসুক।')); }
      else if (word.endsWith('namaste')) { word = ''; toast(say('Namaste 🙏 Welcome to OneParcel!', 'नमस्ते 🙏 OneParcel में आपका स्वागत है!', 'নমস্কার 🙏 OneParcel-এ স্বাগতম!')); }
      else if (word.endsWith('pit')) { word = ''; const t = (1.9 + Math.random() * 1.5).toFixed(1); toast(say('Pit stop done in ' + t + ' seconds 🔧 Four tyres, zero drama.', 'पिट स्टॉप ' + t + ' सेकंड में पूरा 🔧 चार टायर, ज़ीरो ड्रामा।', 'পিট স্টপ শেষ ' + t + ' সেকেন্ডে 🔧 চারটা টায়ার, কোনো ঝামেলা নেই।')); }
      else if (word.endsWith('vroom')) { word = ''; stripe(); toast(say('Vroom vroom! 🏎️ Your parcel wishes it was this fast.', 'वरूम वरूम! 🏎️ आपका पार्सल भी इतना तेज़ होना चाहता है।', 'ভুম ভুম! 🏎️ আপনার পার্সেলও এত জোরে ছুটতে চায়।')); }
    }
  });

  // triple-click (or triple-tap) the big headline: parcel rain, works on phones too
  let hits = [];
  document.addEventListener('click', e => {
    if (!(e.target.closest && e.target.closest('main h1, .hero h1'))) return;
    const now = Date.now(); hits = hits.filter(t => now - t < 1200); hits.push(now);
    if (hits.length >= 3) { hits = []; parcelRain(); }
  });

  // flip the theme 8 times in a row: disco (8 is even, so the theme ends up where it started)
  let flips = [];
  document.addEventListener('click', e => {
    if (!(e.target.closest && e.target.closest('#themeToggle'))) return;
    const now = Date.now(); flips = flips.filter(t => now - t < 4000); flips.push(now);
    if (flips.length >= 8) {
      flips = [];
      const root = document.documentElement;
      if (!calm()) { root.classList.add('op-disco'); setTimeout(() => root.classList.remove('op-disco'), 4500); }
      toast(say('Stop flipping the lights! 🪩 Fine, disco mode.', 'बत्ती जलाना-बुझाना बंद करो! 🪩 ठीक है, डिस्को मोड।', 'বাতি জ্বালানো-নেভানো থামান! 🪩 ঠিক আছে, ডিস্কো মোড।'));
    }
  });

  // quiet for 45 seconds on the tracker: a nudge, once per visit
  if (document.getElementById('awb')) {
    let idle, nudged = false;
    const wait = () => {
      clearTimeout(idle);
      if (nudged) return;
      idle = setTimeout(() => {
        if (document.hidden) return;
        nudged = true;
        toast(say('Still there? Your parcel will not track itself 😄', 'अभी यहीं हैं? पार्सल अपने आप ट्रैक नहीं होगा 😄', 'এখনও আছেন? পার্সেল নিজে নিজে ট্র্যাক হবে না 😄'));
      }, window.__opIdleMs || 45000);
    };
    ['pointerdown', 'keydown', 'scroll', 'touchstart', 'mousemove'].forEach(ev => addEventListener(ev, wait, { passive: true }));
    wait();
  }

  // footer logo: five quick clicks
  let clicks = [];
  document.addEventListener('click', e => {
    const logo = e.target.closest && e.target.closest('footer .op-lockup');
    if (!logo) return;
    const now = Date.now(); clicks = clicks.filter(t => now - t < 2500); clicks.push(now);
    if (clicks.length >= 5) {
      clicks = [];
      if (!calm()) { logo.classList.remove('op-spin'); void logo.getBoundingClientRect(); logo.classList.add('op-spin'); }
      toast(say('Box, box, box! 🔧 The pit crew is on it.', 'बॉक्स, बॉक्स! 🔧 पिट क्रू लग गया है।', 'বক্স, বক্স! 🔧 পিট ক্রু কাজে লেগে গেছে।'));
    }
  });

  // silly tracking numbers: a joke, then tracking carries on as normal.
  // The courier opens in a new tab and takes you away, so if that happens the joke waits and shows when you come back.
  function toastWhenVisible(msg) {
    setTimeout(() => {
      if (!document.hidden) return toast(msg);
      const back = () => { if (!document.hidden) { document.removeEventListener('visibilitychange', back); setTimeout(() => toast(msg), 400); } };
      document.addEventListener('visibilitychange', back);
    }, 300);
  }
  const open0 = window.open;
  window.open = function () {
    let msg = '';
    try {
      const box = document.getElementById('awb'), n = box ? box.value.replace(/\D/g, '') : '';
      if (n.length >= 5) {
        if (/^(\d)\1+$/.test(n)) msg = n[0] === '0' ? say('All zeros? Even our detective needs something to work with 🕵️', 'सिर्फ़ ज़ीरो? हमारे जासूस को भी कुछ तो चाहिए 🕵️', 'শুধু শূন্য? আমাদের গোয়েন্দারও তো কিছু লাগে 🕵️') : say('Same digit all the way down? Bold. We will still try 😄', 'हर अंक एक जैसा? हिम्मत की बात है, फिर भी कोशिश करते हैं 😄', 'সব অঙ্ক একই? সাহস আছে! তবু চেষ্টা করছি 😄');
        else if ('12345678901234567890'.includes(n) || '09876543210'.includes(n)) msg = say('That looks like a luggage lock code 🔒 We will try it anyway.', 'यह तो किसी सूटकेस के ताले का कोड लगता है 🔒 फिर भी कोशिश करते हैं।', 'এটা তো সুটকেসের তালার কোড মনে হচ্ছে 🔒 তবু চেষ্টা করছি।');
      }
    } catch {}
    const w = open0.apply(this, arguments);
    if (msg) toastWhenVisible(msg);
    return w;
  };

  // 404 page: click the big number
  const code = document.querySelector('.nf-code');
  if (code) {
    const jokes = [
      say('Our GPS says: make a U-turn when possible.', 'हमारा GPS कह रहा है: जब संभव हो, यू-टर्न लें।', 'আমাদের GPS বলছে: সুযোগ পেলেই ইউ-টার্ন নিন।'),
      say('This page took a pit stop and never came back.', 'यह पेज पिट स्टॉप पर रुका और लौटा ही नहीं।', 'এই পেজটা পিট স্টপে থেমেছিল, আর ফেরেনি।'),
      say('We looked everywhere. Even under the sofa.', 'हमने हर जगह ढूँढा। सोफ़े के नीचे भी।', 'আমরা সবখানে খুঁজেছি। সোফার নিচেও।'),
      say("Plot twist: you're the one who got lost, not the parcel.", 'ट्विस्ट: खोया पार्सल नहीं, आप हैं।', 'টুইস্ট: হারিয়ে গেছেন আপনি, পার্সেল নয়।')
    ];
    let i = -1;
    code.addEventListener('click', () => {
      const wheel = code.querySelector('.nf-wheel'), line = document.querySelector('.nf-joke');
      if (wheel && !calm()) { wheel.classList.remove('go'); void wheel.offsetWidth; wheel.classList.add('go'); }
      i = (i + 1) % jokes.length; if (line) line.textContent = jokes[i];
    });
  }

  // leave the tab and the title misses you (not on the legal or 404 pages)
  if (!document.querySelector('main.legal, main.nf')) {
    let title = '';
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { title = document.title; document.title = say('Come back! Your parcel misses you 📦', 'लौट आइए! आपका पार्सल इंतज़ार कर रहा है 📦', 'ফিরে আসুন! আপনার পার্সেল অপেক্ষা করছে 📦'); }
      else if (title) { document.title = title; title = ''; }
    });
  }

  // for the curious
  try { console.log('%cOP%c  Peeking at the code? Respect. Your parcel is on its way. 📦', 'background:#e10600;color:#fff;font:800 14px sans-serif;padding:3px 8px;border-radius:4px', 'font:14px sans-serif'); } catch {}
})();

/* ═══ Installed app: register the small helper that receives text shared into OneParcel ═══
   Visitors who have not installed the app load no service worker at all, so normal page loads are not touched. */
(function () {
  if (!('serviceWorker' in navigator)) return;
  const register = () => navigator.serviceWorker.register('/sw.js').catch(() => {});
  if ((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone) register();
  addEventListener('appinstalled', register);
})();
