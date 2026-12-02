// Auto Detection 2.0
// Works out which courier a tracking number belongs to. It reads:
//   1. pasted tracking links  (bluedart.com/...trackNo=123, fedex.com/...tracknumbers=123 ...)
//   2. pasted SMS / email text ("Your order shipped via Delhivery, AWB 1234567890123")
//   3. the number format itself (prefix, length, letters/digits), each rule with a confidence
//   4. the visitor's own recent shipments (same courier + same prefix/length = small boost)
// and returns a ranked list of likely couriers. Strong evidence (a link, a courier name,
// or a unique prefix/format) is marked "confident"; plain-digit numbers are only ever guesses,
// so they come back as a list for the visitor to choose from.
// To add a courier: add its host to HOSTS, its name to NAMES and its number format to RULES.
const Detect = (function () {

  // ── Hostnames → courier (pasted links) ──
  const HOSTS = [
    [/(^|\.)bluedart\.com$/, 'bluedart'],
    [/(^|\.)dtdc\.(com|in)$/, 'dtdc'],
    [/(^|\.)delhivery\.com$/, 'delhivery'],
    [/(^|\.)ekartlogistics\.com$/, 'ekart'],
    [/(^|\.)dhl\.com$/, 'dhl'],
    [/(^|\.)xpressbees\.com$/, 'xpressbees'],
    [/(^|\.)valmo\.in$/, 'valmo'],
    [/(^|\.)fedex\.com$/, 'fedex'],
    [/(^|\.)aramex\.com$/, 'aramex'],
    [/(^|\.)ups\.com$/, 'ups'],
    [/(^|\.)track\.amazon\.in$/, 'amazon'],
    [/(^|\.)picoxpress\.com$/, 'picoxpress'],
    [/(^|\.)blitznow\.in$/, 'blitz'],
    [/(^|\.)shiprocket\.(co|in)$/, 'shiprocket'],
    [/(^|\.)shadowfax\.in$/, 'shadowfax'],
    [/(^|\.)indiapost\.gov\.in$/, 'indiapost'],
  ];

  // ── Courier names mentioned in text (SMS, e-mails) ──
  const NAMES = [
    [/blue\s*dart/i, 'bluedart'],
    [/\bdtdc\b/i, 'dtdc'],
    [/delhivery/i, 'delhivery'],
    [/ekart/i, 'ekart'],
    [/\bdhl\b/i, 'dhl'],
    [/xpress\s*bees/i, 'xpressbees'],
    [/valmo/i, 'valmo'],
    [/fedex|fed\s*ex/i, 'fedex'],
    [/aramex/i, 'aramex'],
    [/\bups\b/i, 'ups'],
    [/amazon\s*(shipping|transport|logistics)|\bATS\b/i, 'amazon'],
    [/pico\s*xpress/i, 'picoxpress'],
    [/blitz\s*now|\bblitz\b/i, 'blitz'],
    [/shadow\s*fax/i, 'shadowfax'],
    [/india\s*post|speed\s*post|indiapost/i, 'indiapost'],
    [/ship\s*rocket/i, 'shiprocket'],     // last: a real courier named in the same text wins
  ];

  // Query-string keys that usually carry the number
  const PARAM_KEYS = ['trackno', 'tracknumbers', 'trackingnumber', 'tracknum', 'trackingid', 'tracking-id',
    'tracking_id', 'awbno', 'awb', 'waybill', 'shipmentnumber', 'consignment', 'id', 'number', 'q'];

  // ── Number-format rules ──
  // Each rule: courier, a test on the cleaned value, a confidence (0..1) and a short reason.
  // Strong, unique formats get high confidence. Shared formats (plain digits) get lower
  // confidence and are told apart by length and leading digits.
  const D = n => new RegExp('^\\d{' + n + '}$');
  const RULES = [
    // Letter-prefixed / unique formats
    { c: 'ups',        re: /^1Z[0-9A-Z]{16}$/,               s: 0.99, why: '1Z + 16 characters' },
    { c: 'ups',        re: /^T\d{10}$/,                      s: 0.55, why: 'T + 10 digits' },
    { c: 'indiapost',  re: /^[A-Z]{2}\d{9}IN$/,              s: 0.97, why: 'postal format ending in IN' },
    { c: 'amazon',     re: /^TBA\d{12,15}$/,                 s: 0.97, why: 'TBA + digits' },
    { c: 'dhl',        re: /^(JD|JJD|GM)\d{16,20}$/,         s: 0.95, why: 'DHL eCommerce prefix' },
    { c: 'dtdc',       re: /^\d[A-Z]\d{9}$/,                s: 0.9,  why: 'DTDC format (digit, letter, 9 digits)' },
    { c: 'dtdc',       re: /^D\d{8,9}$/,                    s: 0.7,  why: 'D + digits (DTDC)' },
    { c: 'ekart',      re: /^(FMP[A-Z]|FMPP|FMPC|MYPP|MYPC|FM[A-Z]{2})\d{8,14}$/, s: 0.93, why: 'Ekart / Flipkart prefix' },
    { c: 'valmo',      re: /^VL[0-9A-Z]{8,14}$/,             s: 0.93, why: 'Valmo VL prefix' },
    { c: 'blitz',      re: /^NSD\d{9}$/,                    s: 0.95, why: 'Blitz NSD + 9 digits' },
    { c: 'shadowfax',  re: /^SF\d{9,12}[A-Z]{2,4}$/,         s: 0.93, why: 'Shadowfax SF + digits + letters' },
    { c: 'shadowfax',  re: /^SF[0-9A-Z]{8,14}$/,             s: 0.6,  why: 'Shadowfax SF prefix' },

    // Plain-digit formats (shared, so scored by how typical the length is)
    { c: 'picoxpress', re: /^14\d{10}$/,                     s: 0.72, why: '12 digits starting with 14 (Pico Xpress)' },
    { c: 'fedex',      re: /^[0-24-9]\d{11}$/,                s: 0.6,  why: '12 digits' },
    { c: 'fedex',      re: /^3\d{11}$/,                     s: 0.5,  why: '12 digits' },
    { c: 'dhl',        re: D(10),                            s: 0.55,  why: '10 digits' },
    { c: 'bluedart',   re: D(11),                            s: 0.6,  why: '11 digits' },
    { c: 'bluedart',   re: /^[5-9]\d{10}$/,                 s: 0.72, why: '11 digits starting 5-9' },
    { c: 'dhl',        re: D(11),                            s: 0.45, why: '11 digits (Blue Dart is part of DHL)' },
    { c: 'delhivery',  re: /^\d{12,14}$/,                    s: 0.5,  why: '12-14 digits' },
    { c: 'delhivery',  re: D(13),                            s: 0.6, why: '13 digits' },
    { c: 'delhivery',  re: D(14),                            s: 0.57, why: '14 digits' },
    { c: 'delhivery',  re: /^3\d{14}$/,                     s: 0.65, why: '15 digits starting with 3' },
    { c: 'delhivery',  re: D(15),                           s: 0.5,  why: '15 digits' },
    { c: 'xpressbees', re: /^1\d{13}$/,                      s: 0.6, why: '14 digits starting with 1' },
    { c: 'xpressbees', re: /^1\d{14}$/,                      s: 0.7,  why: '15 digits starting with 1' },
    { c: 'xpressbees', re: /^\d{13,15}$/,                    s: 0.35, why: '13-15 digits' },
    { c: 'amazon',     re: /^3\d{11}$/,                     s: 0.75, why: '12 digits starting with 3 (Amazon Shipping)' },
    { c: 'amazon',     re: D(12),                           s: 0.4,  why: '12 digits' },
    { c: 'amazon',     re: /^\d{13,14}$/,                    s: 0.2,  why: '13-14 digits' },
  ];

  // ── Helpers ──
  const clean = v => String(v || '').trim().replace(/[\s\-_.]+/g, '').toUpperCase();

  function hostCourier(host) {
    host = host.toLowerCase();
    if (host === 'amazon.in' || host.endsWith('.amazon.in')) return host.startsWith('track.') ? 'amazon' : null;
    for (const [re, id] of HOSTS) if (re.test(host)) return id;
    return null;
  }

  // Pull a link and its number out of pasted text
  function fromUrl(text) {
    const m = String(text).match(/https?:\/\/[^\s<>"']+/i);
    if (!m) return null;
    let u;
    try { u = new URL(m[0].replace(/[),.;]+$/, '')); } catch { return null; }
    const courier = hostCourier(u.hostname);
    if (!courier) return null;
    let num = '';
    for (const [k, v] of u.searchParams) {
      if (PARAM_KEYS.includes(k.toLowerCase()) && v) { num = v.split(/[,\s]/)[0]; break; }
    }
    if (!num) {
      const seg = u.pathname.split('/').filter(Boolean).pop() || '';
      if (/\d{6,}/.test(seg) && !/\.(html?|php|aspx?)$/i.test(seg)) num = seg;
    }
    return { courier, number: clean(num) };
  }

  // Pull the most number-like token out of free text (SMS, e-mail)
  function fromText(text) {
    const s = String(text);
    let courier = null;
    for (const [re, id] of NAMES) if (re.test(s)) { courier = id; break; }

    // Prefer a token that follows a keyword like AWB / tracking / consignment / waybill
    const kw = s.match(/(?:awb|a\.w\.b|tracking|track(?:ing)?\s*(?:no|number|id)|consignment|waybill|lr|docket|shipment)\s*(?:no\.?|number|id|#|:|-|is)*\s*[:#-]?\s*([A-Za-z0-9][A-Za-z0-9\- ]{3,40})/i);
    if (kw) {
      // take the first word; if it is all digits, also join the digit groups that follow ("1234 5678 90123")
      const words = kw[1].trim().split(/\s+/);
      let num = words[0];
      if (/^\d+$/.test(num)) { for (let i = 1; i < words.length && /^\d+$/.test(words[i]); i++) num += words[i]; }
      if (num.replace(/\D/g, '').length >= 6 || /^[A-Za-z0-9\-]{8,}$/.test(num)) return { courier, number: clean(num) };
    }

    // Otherwise the best-looking token: has digits, 8+ chars, not a phone-style or date-style value
    const tokens = (s.match(/[A-Za-z0-9][A-Za-z0-9\-]{7,29}/g) || [])
      .filter(t => /\d/.test(t) && !/^\d{1,2}-\d{1,2}-\d{2,4}$/.test(t));
    if (!tokens.length) return { courier, number: '' };
    let best = tokens[0], bestScore = -1;
    for (const t of tokens) {
      const r = scoreNumber(clean(t));
      const top = r.length ? r[0].score : 0;
      if (top > bestScore) { best = t; bestScore = top; }
    }
    return { courier, number: clean(best) };
  }

  function scoreNumber(num) {
    const out = {};
    if (!num || num.length < 6) return [];
    for (const r of RULES) {
      if (!r.s || !r.re.test(num)) continue;
      if (!out[r.c] || r.s > out[r.c].score) out[r.c] = { id: r.c, score: r.s, reason: r.why };
    }
    return Object.values(out);
  }

  // Learn from the visitor's own history: same courier, same length and the same first 3-4 characters
  function historyBoost(num) {
    let recent = [];
    try { recent = (typeof getRecent === 'function') ? getRecent() : []; } catch {}
    const boost = {};
    for (const it of recent) {
      const a = clean(it.awb);
      if (!a || a === num || a.length !== num.length) continue;
      const pre = /^[A-Z]/.test(num) ? 3 : 4;
      if (a.slice(0, pre) === num.slice(0, pre)) boost[it.courier] = Math.max(boost[it.courier] || 0, 0.2);
    }
    return boost;
  }

  // ── Learning ──
// Plain-digit numbers can't be told apart by rules alone, so the detector also learns the "shape"
// of a number: its length and first two digits (e.g. 12 digits starting 37).
//  • SEEDS: shapes confirmed from real shipments.
//  • Learned: every time a visitor opens a courier's page for a number, or sends it to the tracker,
//    that shape is remembered on their own device, and the next similar number ranks that courier first.
const SEEDS = {
  'D12:37': 'amazon',        // Amazon Shipping
  'D15:35': 'delhivery',
  'D15:15': 'xpressbees',
  'D11:82': 'bluedart',
  'D12:14': 'picoxpress',
};
const LEARN_KEY = 'op_learn';

function shapeOf(num) { return /^\d{9,}$/.test(num) ? 'D' + num.length + ':' + num.slice(0, 2) : null; }

function loadLearn() {
  try { return JSON.parse(localStorage.getItem(LEARN_KEY)) || {}; } catch { return {}; }
}

function learn(number, courier) {
  const shape = shapeOf(clean(number));
  if (!shape || !courier) return;
  try {
    const all = loadLearn();
    all[shape] = all[shape] || {};
    all[shape][courier] = (all[shape][courier] || 0) + 1;
    localStorage.setItem(LEARN_KEY, JSON.stringify(all));
  } catch {}
}

function shapeBoost(num) {
  const shape = shapeOf(num);
  const boost = {};
  if (!shape) return boost;
  if (SEEDS[shape]) boost[SEEDS[shape]] = { add: 0.12, learned: false };
  const mine = loadLearn()[shape] || {};
  for (const id in mine) {
    const add = Math.min(0.3, 0.1 * mine[id]);          // 1 time +0.1, 2 times +0.2, 3 or more +0.3
    boost[id] = { add: (boost[id] ? boost[id].add : 0) + add, learned: true };
  }
  return boost;
}

// ── Main entry ──
  // analyze(text) → { number, source, results: [{ id, score, reason }], top, confident, changed }
  //   source: 'url' | 'text' | 'number'
  //   confident: true when the top courier is backed by strong evidence
  function analyze(raw) {
    const text = String(raw || '').trim();
    const res = { number: '', source: 'number', results: [], top: null, confident: false, changed: false };
    if (!text) return res;

    let number = clean(text);
    let hinted = null;       // courier named by a link or by words around the number
    let source = 'number';

    if (/https?:\/\//i.test(text)) {
      const u = fromUrl(text);
      if (u) { hinted = u.courier; number = u.number; source = 'url'; }
    } else if (/\s/.test(text.trim()) && text.trim().length > 14 && !scoreNumber(number).some(r => r.score >= 0.85)) {
      const t = fromText(text);
      if (t.number) { number = t.number; source = 'text'; }
      if (t.courier) hinted = t.courier;
    }

    res.number = number;
    res.source = source;
    // the page replaces the box content with the clean number only for links, SMS text and plain spaced numbers
    res.changed = number !== text && (source !== 'number' || /^[A-Za-z0-9\s\-._]{1,40}$/.test(text));

    const byId = {};
    scoreNumber(number).forEach(r => { byId[r.id] = r; });

    if (hinted) {
      // A link or a courier name is strong evidence; a format that agrees makes it stronger
      const agree = byId[hinted];
      byId[hinted] = { id: hinted, score: Math.min(0.99, source === 'url' ? 0.96 : 0.9) + (agree ? 0.01 : 0),
        reason: source === 'url' ? 'courier link' : 'courier named in text' };
    }

    const sb = shapeBoost(number);
    Object.keys(sb).forEach(id => {
      if (byId[id]) { if (byId[id].score < 0.85) byId[id].score = Math.min(0.84, byId[id].score + sb[id].add); }   // learning never makes a guess 'certain'
      else byId[id] = { id, score: Math.min(0.84, 0.3 + sb[id].add), reason: 'known number shape' };
      if (sb[id].learned) byId[id].learned = true;
    });

    const boost = historyBoost(number);
    Object.keys(boost).forEach(id => {
      if (byId[id]) { byId[id].score = Math.min(0.97, byId[id].score + boost[id]); byId[id].reason += ' · matches your history'; }
      else byId[id] = { id, score: 0.3 + boost[id], reason: 'matches your history' };
    });

    res.results = Object.values(byId).sort((a, b) => b.score - a.score).slice(0, 4);
    res.top = res.results[0] || null;
    if (res.top) {
      const second = res.results[1] ? res.results[1].score : 0;
      res.confident = res.top.score >= 0.85;   // plain-digit guesses never reach this: they are shown as a list
    }
    return res;
  }

  return { analyze, clean, learn };
})();
