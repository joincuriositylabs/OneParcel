#!/usr/bin/env python3
"""Browser smoke test for OneParcel: run it before every deploy.

    pip install playwright && playwright install chromium     (once)
    python3 tests/browser/smoke.py            full run, about 3 minutes
    python3 tests/browser/smoke.py --quick    one language and theme, about 1 minute

It serves the site from this folder on a free local port (404 page and clean addresses like /track included),
opens it in a real browser at desktop and phone size, and prints PASS or FAIL for each check. Exit code 1 if anything fails.
It never contacts a courier: window.open is replaced so the address that would have opened is recorded instead."""
import argparse, http.server, json, mimetypes, os, re, socketserver, subprocess, sys, threading, urllib.parse

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
read = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()

# ───────── local server (clean addresses, 404 page, request log) ─────────
class Handler(http.server.BaseHTTPRequestHandler):
    log = []
    def log_message(self, *a): pass
    def _serve(self):
        Handler.log.append(self.command + ' ' + self.path)
        rel = urllib.parse.urlsplit(self.path).path.lstrip('/') or 'index.html'
        full = None
        for c in (rel, rel + '.html', os.path.join(rel, 'index.html')):
            f = os.path.normpath(os.path.join(ROOT, c))
            if f.startswith(ROOT) and os.path.isfile(f): full = f; break
        code = 200
        if not full: full, code = os.path.join(ROOT, '404.html'), 404
        data = open(full, 'rb').read()
        ctype = 'application/manifest+json' if full.endswith('.webmanifest') else ('text/javascript' if full.endswith('.js') else (mimetypes.guess_type(full)[0] or 'application/octet-stream'))
        self.send_response(code); self.send_header('Content-Type', ctype); self.send_header('Content-Length', str(len(data))); self.send_header('Cache-Control', 'no-cache'); self.end_headers(); self.wfile.write(data)
    do_GET = _serve
    def do_POST(self): Handler.log.append('POST ' + self.path); self.send_error(405)

def start_server():
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), Handler); srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d' % srv.server_address[1]

# ───────── tiny test framework ─────────
RESULTS = []
def check(name, cond, extra=''):
    RESULTS.append((bool(cond), name, '' if cond else str(extra)[:300]))
    print(('PASS ' if cond else 'FAIL ') + name + ('' if cond else '   <- ' + str(extra)[:300]), flush=True)

NOTICE = (re.search(r"notice: '([0-9-]+)'", read('js/consent.js')) or [None, ''])[1]
BASE_INIT = ("localStorage.setItem('op_consent',JSON.stringify({analytics:false,t:1,v:2,notice:'%s'}));"
             "localStorage.setItem('op_ask',JSON.stringify({next:9999999999999}));" % NOTICE)
STUB_OPEN = "window.__open=[];window.open=function(u){window.__open.push(u);return null};"
PAGES = ['index.html', 'track.html', 'privacy.html', 'terms.html', 'cookies.html', 'nope-404']
SILLY_OK = ''

def new_page(b, init='', size=(1280, 900), mobile=False, **kw):
    ctx = b.new_context(viewport={'width': size[0], 'height': size[1]}, has_touch=mobile, is_mobile=mobile, **kw)
    ctx.add_init_script(BASE_INIT + init)
    pg = ctx.new_page(); pg.errors = []
    pg.on('pageerror', lambda e: pg.errors.append('JS error: ' + str(e)[:100]))
    return ctx, pg

def goto(pg, base, path, wait=3200):          # the logo intro takes about 2.5 s; wait it out before clicking
    pg.goto(base + path); pg.wait_for_timeout(wait)

toast = lambda pg: pg.evaluate("(()=>{const t=document.getElementById('opToast');return t&&t.classList.contains('on')?t.textContent:''})()")
rain = lambda pg: pg.evaluate("document.querySelectorAll('.op-rain').length")
heading = lambda pg: pg.evaluate("document.getElementById('heroAccent').textContent")

# ───────── 1. files ─────────
def test_files():
    try: man = json.loads(read('manifest.webmanifest')); vj = json.loads(read('vercel.json'))
    except Exception as e: return check('manifest.webmanifest and vercel.json are valid JSON', False, e)
    check('manifest.webmanifest and vercel.json are valid JSON', True)
    check('manifest icons exist', all(os.path.exists(os.path.join(ROOT, i['src'].lstrip('/'))) for i in man['icons']))
    for f in ('index', 'track', 'privacy', 'terms', 'cookies', '404'):
        h = read(f + '.html')
        check(f'{f}.html: manifest link, lang, viewport, balanced <div>', 'rel="manifest"' in h and '<html lang=' in h and 'name="viewport"' in h and h.count('<div') == h.count('</div>'))
    check('sitemap/sitemap.xml and robots.txt exist', os.path.exists(os.path.join(ROOT, 'sitemap/sitemap.xml')) and 'sitemap/sitemap.xml' in read('robots.txt'))
    check('no leftover references to removed files', not re.search(r'track-board\.css|js/refer\.js|js/postTrack\.js', ''.join(read(f + '.html') for f in ('index', 'track'))))
    if subprocess.call(['node', '-v'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL) == 0:
        r = subprocess.run(['node', 'tests/detect.test.js'], cwd=ROOT, capture_output=True, text=True)
        check('courier detection unit tests (node tests/detect.test.js)', r.returncode == 0, r.stdout[-200:] + r.stderr[-200:])

# ───────── 2. every page: errors, blocked requests, sideways scroll ─────────
def test_sweep(b, base, quick):
    combos = [('dark', 'en', False)] if quick else [(t, l, m) for t in ('dark', 'light') for l in ('en', 'hi', 'bn') for m in (False, True)]
    if quick: combos = [('dark', 'en', False), ('light', 'en', True)]
    problems = {}
    for theme, lang, mob in combos:
        ctx, _ = new_page(b, "localStorage.setItem('oneparcel_theme','%s');localStorage.setItem('oneparcel_lang','%s');window.__csp=[];document.addEventListener('securitypolicyviolation',e=>window.__csp.push(e.violatedDirective+' '+e.blockedURI));" % (theme, lang), (390, 844) if mob else (1280, 800), mob)
        for name in PAGES:
            pg = ctx.new_page(); tag = f'{name} [{theme}/{lang}/{"phone" if mob else "desktop"}]'
            pg.on('pageerror', lambda e, t=tag: problems.setdefault('script error', []).append(f'{t}: {str(e)[:80]}'))
            pg.on('console', lambda m, t=tag, n=name: problems.setdefault('console ' + m.type, []).append(f'{t}: {m.text[:80]}') if m.type in ('error', 'warning') and not (n == 'nope-404' and '404' in m.text) else None)
            pg.on('response', lambda r, t=tag, n=name: problems.setdefault('failed request', []).append(f'{t}: {r.status} {r.url[-40:]}') if r.status >= 400 and not (n == 'nope-404' and r.url.endswith('/nope-404')) else None)
            pg.goto(f'{base}/{name}'); pg.wait_for_timeout(600)
            if pg.evaluate("document.documentElement.scrollWidth>document.documentElement.clientWidth+1"): problems.setdefault('sideways scroll', []).append(tag)
            csp = pg.evaluate('window.__csp')
            if csp: problems.setdefault('blocked by security policy', []).append(f'{tag}: {csp}')
            if pg.evaluate("[...document.images].some(i=>i.complete&&i.naturalWidth===0)"): problems.setdefault('broken image', []).append(tag)
            pg.close()
        ctx.close()
    check(f'every page loads cleanly ({len(combos)} theme/language/size combinations x {len(PAGES)} pages)', not problems, json.dumps({k: v[:2] for k, v in problems.items()}))

# ───────── 3. tracking ─────────
HOSTS = {'bluedart': 'bluedart.com', 'dtdc': 'dtdc.com', 'delhivery': 'delhivery.com', 'ekart': 'ekartlogistics.com', 'dhl': 'dhl.com', 'xpressbees': 'xpressbees.com', 'valmo': 'valmo.in', 'fedex': 'fedex.com', 'aramex': 'aramex.com', 'ups': 'ups.com', 'amazon': 'track.amazon.in', 'picoxpress': 'picoxpress.com', 'blitz': 'blitznow.in', 'shadowfax': 'shadowfax.in', 'indiapost': 'indiapost.gov.in', 'shiprocket': 'shiprocket.co'}
def test_tracking(b, base):
    ctx, pg = new_page(b, STUB_OPEN, permissions=['clipboard-read', 'clipboard-write'])
    goto(pg, base, '/track.html')
    wrong = []
    for k, host in HOSTS.items():
        pg.evaluate('window.__open=[]'); pg.click('#btn-' + k); pg.wait_for_timeout(300)
        redirect_only = k in ('shadowfax', 'indiapost')
        if not redirect_only: pg.fill('#awb', '7D118600963')
        pg.click('#trackBtn'); pg.wait_for_timeout(150)
        u = (pg.evaluate('window.__open') or [''])[0]
        if not (host in u and 'utm_source=oneparcel.vercel.app' in u and (redirect_only or '7D118600963' in u)): wrong.append((k, u[:60]))
    check('all 16 couriers open the right site with the number and utm_source tag', not wrong, wrong[:3])
    pg.click('#btn-bluedart'); pg.wait_for_timeout(300); pg.fill('#awb', ''); pg.evaluate('window.__open=[]')
    pg.evaluate("window.__errSeen=false;new MutationObserver(()=>{if(document.getElementById('err').textContent.trim())window.__errSeen=true}).observe(document.getElementById('err'),{childList:true,characterData:true,subtree:true})")
    pg.click('#trackBtn'); pg.wait_for_timeout(150)
    check('empty number: shows an error and opens nothing', pg.evaluate('window.__errSeen') and pg.evaluate('window.__open.length') == 0)
    pg.fill('#awb', '1234567890'); pg.evaluate('window.__open=[]'); pg.press('#awb', 'Enter'); pg.wait_for_timeout(150)
    check('Enter key tracks', pg.evaluate('window.__open.length') == 1)
    pg.reload(); pg.wait_for_timeout(1500); pg.evaluate("document.getElementById('btn-bluedart').click()"); pg.wait_for_timeout(500)
    check('recently tracked list survives a reload', pg.evaluate("document.getElementById('recentList').children.length") >= 1)
    pg.click('#bulkToggle'); pg.fill('#bulkInput', '111\n222\n\n333'); pg.evaluate('window.__open=[]'); pg.evaluate('trackBulk()')
    check('bulk tracking opens one page per line and skips blanks', pg.evaluate('window.__open.length') == 3); pg.click('#bulkToggle')
    pg.fill('#awb', '999'); pg.click('#clearBtn'); check('clear (x) button empties the box', pg.input_value('#awb') == '')
    pg.evaluate("navigator.clipboard.writeText('  55 66 77  ')"); pg.click('#pasteBtn'); pg.wait_for_timeout(300)
    check('paste button fills the box', pg.input_value('#awb').strip() != '')
    pg.evaluate('clearAllRecent()'); pg.wait_for_timeout(200)
    check('clear all recent: section hidden and nothing left in storage', pg.evaluate("getComputedStyle(document.getElementById('recentSection')).display") == 'none' and pg.evaluate("Object.keys(localStorage).filter(k=>k.includes('recent')).length") == 0)
    pg.click('#btn-dtdc'); pg.wait_for_timeout(200)
    check('DTDC shows its CAPTCHA warning', pg.evaluate("getComputedStyle(document.getElementById('dtdcWarning')).display") != 'none')
    pg.click('#qrBtn'); pg.wait_for_timeout(700)
    check('scan button without a camera closes cleanly with a message', pg.evaluate("document.getElementById('err').textContent.length") > 0 and not pg.evaluate("document.getElementById('qrModalOverlay').classList.contains('visible')"))
    was = pg.evaluate("document.documentElement.classList.contains('light')"); pg.click('#themeToggle'); pg.wait_for_timeout(250)
    check('theme toggle switches and remembers the theme', pg.evaluate("document.documentElement.classList.contains('light')") != was and pg.evaluate("localStorage.getItem('oneparcel_theme')") in ('light', 'dark'))
    pg.click('#langBtn'); pg.wait_for_timeout(200)
    check('language menu offers English, Hindi and Bengali', pg.evaluate("document.body.innerText.includes('हिन्दी') && document.body.innerText.includes('বাংলা')"))
    check('no script errors while tracking', not pg.errors, pg.errors[:2]); ctx.close()

# ───────── 4. links, sharing, auto detection ─────────
def test_links(b, base):
    ctx, pg = new_page(b, STUB_OPEN, permissions=['clipboard-read', 'clipboard-write'])
    goto(pg, base, '/track.html'); pg.click('#btn-bluedart'); pg.wait_for_timeout(300); pg.fill('#awb', '12345678901')
    pg.evaluate('shareTracking()'); pg.wait_for_timeout(400); link = pg.evaluate('navigator.clipboard.readText()')
    check('Share tracking link: courier in the address, number after the #', '?courier=bluedart' in link and '#awb=12345678901' in link and 'awb=' not in link.split('#')[0], link)
    Handler.log.clear(); pg.goto(link); pg.wait_for_timeout(1200)
    check('opening a shared link selects the courier and fills the number', heading(pg) == 'BlueDart' and pg.input_value('#awb') == '12345678901')
    check('the number is removed from the address bar and never reached the server', 'awb' not in pg.url and not any('12345678901' in l for l in Handler.log), pg.url)
    pg.goto(base + '/track.html?courier=ekart&awb=555666777'); pg.wait_for_timeout(1000)
    check('old-style ?awb= links still work', heading(pg) == 'Ekart' and pg.input_value('#awb') == '555666777')
    pg.goto(base + '/track.html#awb=12345678901'); pg.wait_for_timeout(1200)
    check('a number with no courier runs Auto Detection', pg.evaluate("!document.getElementById('autoResult').hidden"))
    sms = 'Your BlueDart shipment 12345678901 is out for delivery. Track: https://www.bluedart.com/tracking'
    pg.goto(base + '/track.html#share=' + urllib.parse.quote(sms)); pg.wait_for_timeout(1200)
    check('shared SMS text is recognised by Auto Detection', 'BlueDart' in pg.evaluate("document.getElementById('autoResult').innerText"))
    pg.goto(base + '/track.html#something-else'); pg.wait_for_timeout(600)
    check('other # links are left alone', pg.evaluate('location.hash') == '#something-else')
    check('no script errors', not pg.errors, pg.errors[:2]); ctx.close()

# ───────── 5. privacy banner ─────────
def test_consent(b, base):
    def run(steps):
        ctx = b.new_context(viewport={'width': 1280, 'height': 900}); reqs = []
        ctx.route('**/_vercel/insights/script.js', lambda r: r.fulfill(status=200, content_type='text/javascript', body='window.__va=(window.__va||0)+1;'))
        pg = ctx.new_page(); pg.on('request', lambda r: reqs.append(r.url) if '_vercel' in r.url else None)
        pg.goto(base + '/index.html'); pg.wait_for_timeout(1200)
        for s in steps:
            if s == 'allow': pg.click('#opConsentAllow')
            elif s == 'deny': pg.click('#opConsentDeny')
            elif s == 'reopen': pg.evaluate("document.getElementById('opPrivacyBtn').click()")
            elif s == 'reload': pg.reload()
            pg.wait_for_timeout(1000)
        out = (len(reqs), pg.evaluate('!!window.__va')); ctx.close(); return out
    check('first visit, "No thanks": analytics never loads (also after a reload)', run(['deny']) == (0, False) and run(['deny', 'reload']) == (0, False))
    check('"Allow" loads analytics; allowing then choosing "No" stops it', run(['allow', 'reload'])[1] is True and run(['allow', 'reopen', 'deny'])[1] is False)

# ───────── 6. 404 page ─────────
def test_404(b, base):
    ctx, pg = new_page(b); r = pg.goto(base + '/oops/deep/nope'); pg.wait_for_timeout(3200)
    check('wrong address: 404 status and the branded page', r.status == 404 and 'Page not found' in pg.title() and pg.evaluate("!!document.querySelector('.nf-code')"))
    check('404 page is styled at any depth and has no sideways scroll', pg.evaluate("getComputedStyle(document.querySelector('.nf-code')).color") != 'rgb(0, 0, 0)' and not pg.evaluate("document.documentElement.scrollWidth>document.documentElement.clientWidth+1"))
    pg.click('.nf-primary'); pg.wait_for_timeout(1000); check('404: "Track a parcel" goes to the tracker', pg.url.rstrip('/').endswith('/track'), pg.url); ctx.close()

# ───────── 7. easter eggs ─────────
def test_eggs(b, base):
    ctx, pg = new_page(b, STUB_OPEN + 'window.__opIdleMs=1500;'); goto(pg, base, '/track.html')
    pg.keyboard.type('rain'); pg.wait_for_timeout(300); check('type "rain": parcels fall and a message shows', rain(pg) == 26 and 'parcels' in toast(pg).lower())
    pg.evaluate("document.getElementById('opToast').classList.remove('on')"); pg.keyboard.type('vroom'); pg.wait_for_timeout(250); check('type "vroom": racing stripe and message', 'Vroom' in toast(pg))
    pg.evaluate("document.getElementById('opToast').classList.remove('on')"); pg.click('#btn-bluedart'); pg.wait_for_timeout(300); pg.focus('#awb'); pg.keyboard.type('party')
    check('typing in the number box never triggers an egg', toast(pg) == '' and pg.input_value('#awb') == 'party')
    pg.fill('#awb', '1234567890'); pg.click('#trackBtn'); pg.wait_for_timeout(700); check('silly number: joke shows and tracking still opens', 'luggage' in toast(pg) and pg.evaluate('window.__open.length') >= 1)
    pg.evaluate("document.getElementById('opToast').classList.remove('on')"); start = pg.evaluate("document.documentElement.classList.contains('light')")
    for _ in range(8): pg.evaluate("document.getElementById('themeToggle').click()"); pg.wait_for_timeout(60)
    pg.wait_for_timeout(300); check('8 theme flips: disco mode, theme ends where it started', pg.evaluate("document.documentElement.classList.contains('op-disco')") and pg.evaluate("document.documentElement.classList.contains('light')") == start)
    check('no script errors', not pg.errors, pg.errors[:2]); ctx.close()
    ctx, pg = new_page(b, reduced_motion='reduce'); goto(pg, base, '/track.html'); pg.keyboard.type('rain'); pg.wait_for_timeout(300)
    check('reduced motion: message but no falling parcels', rain(pg) == 0 and 'parcels' in toast(pg).lower()); ctx.close()

# ───────── 8. installable app and "share to OneParcel" ─────────
def test_app(b, base):
    ctx, pg = new_page(b, size=(412, 800), mobile=True); goto(pg, base, '/track.html', 1200)
    cdp = ctx.new_cdp_session(pg); m = cdp.send('Page.getAppManifest'); man = json.loads(m.get('data') or '{}')
    check('browser reads the manifest without errors', man.get('name') == 'OneParcel' and not m.get('errors'), m.get('errors'))
    check('app is installable (no browser installability errors)', not cdp.send('Page.getInstallabilityErrors').get('installabilityErrors'))
    check('a normal visitor gets no service worker', pg.evaluate('navigator.serviceWorker.getRegistrations().then(r=>r.length)') == 0)
    pg.evaluate("window.dispatchEvent(new Event('appinstalled'))"); pg.wait_for_timeout(1800)
    check('after install the helper worker registers', pg.evaluate('navigator.serviceWorker.getRegistration().then(r=>!!(r&&r.active))'))
    sms = 'Your BlueDart shipment 12345678901 is out for delivery. Track: https://www.bluedart.com/tracking'; Handler.log.clear()
    pg.evaluate("""(sms)=>{const f=document.createElement('form');f.method='POST';f.action='/share-target';
      for(const [k,v] of [['title',''],['text',sms],['url','']]){const i=document.createElement('input');i.name=k;i.value=v;f.appendChild(i)} document.body.appendChild(f); f.submit();}""", sms)
    pg.wait_for_url('**/track**', timeout=8000); pg.wait_for_timeout(1800)
    check('sharing an SMS to the app lands on the tracker with BlueDart detected', 'BlueDart' in pg.evaluate("document.getElementById('autoResult').innerText"))
    check('the shared text never reached the server', not any(l.startswith('POST') or '12345678901' in l for l in Handler.log), [l for l in Handler.log if 'POST' in l or '123' in l][:3])
    check('no script errors', not pg.errors, pg.errors[:2]); ctx.close()

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--quick', action='store_true'); args = ap.parse_args()
    test_files()
    try: from playwright.sync_api import sync_playwright
    except ImportError: print('\nThe browser checks need Playwright:  pip install playwright && playwright install chromium'); return 2
    srv, base = start_server()
    with sync_playwright() as p:
        b = p.chromium.launch()
        for fn, a in ((test_sweep, (b, base, args.quick)), (test_tracking, (b, base)), (test_links, (b, base)), (test_consent, (b, base)), (test_404, (b, base)), (test_eggs, (b, base)), (test_app, (b, base))):
            try: fn(*a)
            except Exception as e: check(fn.__name__ + ' ran to the end', False, repr(e))
        b.close()
    srv.shutdown()
    bad = [r for r in RESULTS if not r[0]]
    print('\n%d passed, %d failed' % (len(RESULTS) - len(bad), len(bad)))
    return 1 if bad else 0

if __name__ == '__main__': sys.exit(main())
