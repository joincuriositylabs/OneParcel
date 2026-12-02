// Run with:  node tests/detect.test.js
// Every real tracking number we have been given, with the courier it belongs to.
// Add new ones here whenever a number is detected wrongly, then fix js/detect.js until this passes.
const fs = require('fs');
const path = require('path');

const store = {};
global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } };
global.getRecent = () => [];
eval(fs.readFileSync(path.join(__dirname, '../js/detect.js'), 'utf8').replace('const Detect', 'global.Detect'));

// [number or text, courier that must be listed first, must it be "confident"?]
const SAMPLES = [
  ['FMPP4352740785',                  'ekart',      true],
  ['374744242898',                    'amazon',     false],
  ['82172967240',                     'bluedart',   false],
  ['VL0085896797618',                 'valmo',      true],
  ['358993141799813',                 'delhivery',  false],
  ['152980560228496',                 'xpressbees', false],
  ['7D118600963',                     'dtdc',       true],
  ['https://www.dtdc.com/track-your-shipment/?awb=7D118600963', 'dtdc', true],
  ['SF3638113634NWM',                 'shadowfax',  true],
  ['140101169130',                    'picoxpress', false],
  ['1401 0116 9130',                  'picoxpress', false],
  ['NSD832654723',                    'blitz',      true],
  ['nsd 832654723',                   'blitz',      true],
  ['https://track.blitznow.in/NSD832654723', 'blitz', true],
  ['sf 3638113634 nwm',               'shadowfax',  true],
  ['1Z999AA10123456784',              'ups',        true],
  ['EE123456789IN',                   'indiapost',  true],
  ['TBA123456789012',                 'amazon',     true],
  ['https://picoxpress.com/shipment/track/140101169130', 'picoxpress', true],
  ['https://shiprocket.co/tracking/14327860370083',      'shiprocket', true],
  ['Shipped via Delhivery, AWB 358993141799813 soon',    'delhivery',  true],
];

// Things that must NOT be offered for these numbers (the courier was never a candidate)
const NEVER = [
  ['82172967240', ['delhivery', 'aramex', 'fedex']],
  ['358993141799813', ['fedex']],
];

let fail = 0;
for (const [input, want, conf] of SAMPLES) {
  const r = Detect.analyze(input);
  const ok = r.top && r.top.id === want && (!conf || r.confident);
  if (!ok) { fail++; console.log('FAIL', input, '→', r.results.map(x => x.id + ':' + x.score).join(' '), '(wanted', want + ')'); }
}
for (const [input, banned] of NEVER) {
  const ids = Detect.analyze(input).results.map(x => x.id);
  banned.forEach(b => { if (ids.includes(b)) { fail++; console.log('FAIL', input, 'should not list', b); } });
}

// Learning: after a visitor confirms a courier for a number shape, similar numbers rank it first
const before = Detect.analyze('123456789012');
Detect.learn('123456789012', 'amazon'); Detect.learn('129999999999', 'amazon'); Detect.learn('120000000001', 'amazon');
const after = Detect.analyze('125555555555');
if (!(after.top.id === 'amazon' && after.top.learned)) { fail++; console.log('FAIL learning', after.results); }
console.log('learning: before', before.top.id, '→ after', after.top.id, after.top.learned ? '(learned)' : '');

console.log(fail ? fail + ' FAILED' : 'all ' + (SAMPLES.length + NEVER.length + 1) + ' checks passed');
process.exit(fail ? 1 : 0);
