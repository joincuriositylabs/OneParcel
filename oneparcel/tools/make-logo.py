"""Builds the OneParcel logo files and puts the mark / lockup into the three pages.
   Needs: pip install playwright pillow  (only to make the PNG and favicon files).
   The wordmark outline path (OneParcel in Syne 500) is kept in tools/wordmark-path.txt."""
import os, re
from playwright.sync_api import sync_playwright
from PIL import Image

E = 'utf8'
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
os.chdir(ROOT)
D = open('tools/wordmark-path.txt', encoding=E).read().strip()
SCALE = '0.04688'

INNER = ('<g transform="translate(8.6 0)"><g transform="translate(40 0) skewX(-20)" fill="none" stroke="%s" stroke-linejoin="miter">'
         '<rect x="18" y="36" width="68" height="62" rx="29" stroke-width="19"/>'
         '<path d="M120 106V44h44a23 23 0 0 1 0 46H120" stroke-width="19"/>'
         '<path d="M22 16H224" stroke-width="14"/></g></g>')
MARK_VB = '28.5 8 242 101'
LOCK_VB = '23 5 254 164'

def mark(red, attrs=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{MARK_VB}" role="img" aria-label="OneParcel"{attrs}>' + INNER % red + '</svg>'
def lockup(text, red, attrs=''):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{LOCK_VB}" role="img" aria-label="OneParcel"{attrs}>' + INNER % red +
            f'<path transform="translate(25 164) scale({SCALE})" fill="{text}" d="{D}"/></svg>')

os.makedirs('logo', exist_ok=True)
files = {
    'logo/oneparcel-mark.svg': mark('#e10600', ' width="488" height="202"'),
    'logo/oneparcel-logo.svg': lockup('#111111', '#e10600', ' width="520" height="326"'),
    'logo/oneparcel-logo-white.svg': lockup('#ffffff', '#e10600', ' width="520" height="326"'),
}
for p, s in files.items(): open(p, 'w', encoding=E).write(s)

ICON_VERSION = '4'      # bump this when the icon changes so Safari fetches it again
ICON_LINKS = (f'<link rel="icon" type="image/png" sizes="32x32" href="favicon/op-32.png?v={ICON_VERSION}"/>\n'
              f'<link rel="icon" type="image/png" sizes="16x16" href="favicon/op-16.png?v={ICON_VERSION}"/>\n'
              f'<link rel="icon" type="image/svg+xml" href="favicon/favicon.svg?v={ICON_VERSION}"/>\n'
              f'<link rel="shortcut icon" href="/favicon.ico?v={ICON_VERSION}"/>\n'
              f'<link rel="apple-touch-icon" sizes="180x180" href="favicon/apple-touch-icon.png?v={ICON_VERSION}"/>\n'
              f'<link rel="mask-icon" href="favicon/safari-pinned-tab.svg" color="#e10600"/>')

# pages: header mark + footer lockup (they follow the theme red and the page text colour)
RED = 'var(--f1-red, #e10600)'
foot = (f'<svg class="op-lockup" viewBox="{LOCK_VB}" role="img" aria-label="OneParcel">' + INNER % RED +
        f'<path transform="translate(25 164) scale({SCALE})" fill="currentColor" d="{D}"/></svg>')
for p in ['index.html', 'track.html', 'support.html', 'suggest.html', 'privacy.html', 'terms.html', 'cookies.html', 'refunds.html']:
    h = open(p, encoding=E).read()
    # header: the lockup inside the logo link; footer: the same lockup, larger
    h = re.sub(r'(<a class="nav-logo"[^>]*>\s*)<svg.*?</svg>', lambda m: m.group(1) + foot.replace('class="op-lockup"', 'class="op-lockup nav-lockup"', 1), h, count=1, flags=re.S)
    h = re.sub(r'(<div class="footer-brand">)<svg.*?</svg>', lambda m: m.group(1) + foot, h, count=1, flags=re.S)
    h = re.sub(r'(?:<link rel="(?:icon|shortcut icon|apple-touch-icon|mask-icon)"[^>]*/>\s*)+', lambda m: ICON_LINKS + '\n', h, count=1)
    open(p, 'w', encoding=E).write(h)

# favicon: the OP mark filling a dark square. Touch icon: the full lockup
sc = 54 / 242
inner = INNER % '#e10600'
fav = (f'<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" fill="#0b0b0f"/>'
       f'<g transform="translate(5 {(64 - 101 * sc) / 2:.2f}) scale({sc:.4f}) translate(-28.5 -8)">{inner}</g></svg>')
open('favicon/favicon.svg', 'w', encoding=E).write(fav)
touch = (f'<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><rect width="180" height="180" fill="#0b0b0f"/>'
         f'<g transform="translate(20 45) scale(0.55) translate(-23 -5)">' + INNER % '#e10600' +
         f'<path transform="translate(25 164) scale({SCALE})" fill="#ffffff" d="{D}"/></g></svg>')

def sized(svg, w, h):
    svg = re.sub(r' width="\d+" height="\d+"', '', svg, count=1)
    return svg.replace('<svg ', f'<svg width="{w}" height="{h}" ', 1)

def render(svg, w, h, path, transparent=True):
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': w, 'height': h})
        pg.set_content(f'<body style="margin:0;background:transparent">{svg}</body>'); pg.screenshot(path=path, omit_background=transparent); b.close()

for name, (w, h) in {'oneparcel-logo': (1560, 978), 'oneparcel-logo-white': (1560, 978), 'oneparcel-mark': (1464, 606)}.items():
    render(sized(open(f'logo/{name}.svg', encoding=E).read(), w, h), w, h, f'logo/{name}.png')
render(sized(fav, 512, 512), 512, 512, '/tmp/fav512.png', False)
fav_img = Image.open('/tmp/fav512.png').convert('RGBA')
fav_img.save('favicon/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
fav_img.save('favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])          # Safari asks for /favicon.ico by default
for n in (16, 32, 192):
    fav_img.resize((n, n), Image.LANCZOS).save(f'favicon/op-{n}.png')
# Safari pinned tab: single-colour mark
open('favicon/safari-pinned-tab.svg', 'w', encoding=E).write(mark('#000000').replace(' role="img" aria-label="OneParcel"', ''))
render(sized(touch, 540, 540), 540, 540, '/tmp/touch540.png', False)
Image.open('/tmp/touch540.png').convert('RGB').resize((180, 180), Image.LANCZOS).save('favicon/apple-touch-icon.png')
print('logo files, favicon and pages updated')
