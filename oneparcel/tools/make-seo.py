#!/usr/bin/env python3
"""Search and share-preview tags, sitemap.xml and robots.txt.

Run from the site folder after changing a page title or the site address:   python3 tools/make-seo.py
- Writes (or refreshes) a block between <!-- seo:start --> and <!-- seo:end --> right after <title> on the main pages.
- Writes sitemap/sitemap.xml (listed in robots.txt) and robots.txt.
- Removes the per-courier pages and rewrites that an earlier version made, if they are still there.
Change BASE below if the site moves to its own domain, then run it again."""
import json, re, html, os, datetime, glob, shutil

BASE = 'https://oneparcel.vercel.app'
IMAGE = BASE + '/logo/og-image.png'
TODAY = datetime.date.today().isoformat()
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

MAIN = {   # file: (path, title, description or None to keep the page's own)
    'index':   ('/',        'OneParcel by CuriosityLabs · Track every courier in one place',
                'Track any courier in one place. Paste a tracking number, link or SMS and OneParcel opens the official BlueDart, Delhivery, DTDC, Ekart and more. Free, no sign-up.'),
    'track':   ('/track',   'Track your shipment · OneParcel',
                'Pick your courier or paste a tracking number, link or SMS. OneParcel finds the courier and opens its official tracking page. Free, no sign-up.'),
    'privacy': ('/privacy', None, None),
    'terms':   ('/terms',   None, None),
    'cookies': ('/cookies', None, None),
}
E = lambda s: html.escape(s, quote=True)
START, END = '<!-- seo:start -->', '<!-- seo:end -->'

def block(path, title, desc, extra=''):
    url = BASE + path if path != '/' else BASE + '/'
    return (f'{START}\n<meta name="description" content="{E(desc)}"/>\n<link rel="canonical" href="{url}"/>\n'
            f'<meta property="og:type" content="website"/>\n<meta property="og:site_name" content="OneParcel"/>\n<meta property="og:locale" content="en_IN"/>\n'
            f'<meta property="og:title" content="{E(title)}"/>\n<meta property="og:description" content="{E(desc)}"/>\n<meta property="og:url" content="{url}"/>\n'
            f'<meta property="og:image" content="{IMAGE}"/>\n<meta property="og:image:width" content="1200"/>\n<meta property="og:image:height" content="630"/>\n'
            f'<meta name="twitter:card" content="summary_large_image"/>\n<meta name="twitter:title" content="{E(title)}"/>\n<meta name="twitter:description" content="{E(desc)}"/>\n<meta name="twitter:image" content="{IMAGE}"/>\n'
            f'{extra}{END}')

def apply(src, path, title, desc, extra=''):
    src = re.sub(re.escape(START) + r'.*?' + re.escape(END) + r'\n?', '', src, flags=re.S)
    own = re.search(r'<meta name="description" content="([^"]*)"\s*/?>\n?', src)
    if desc is None:                       # keep the page's own description (legal pages)
        desc = html.unescape(own.group(1)) if own else ''
    if own: src = src.replace(own.group(0), '', 1)
    t = re.search(r'<title>(.*?)</title>', src, re.S)
    if title is None: title = html.unescape(t.group(1)).strip()
    src = src.replace(t.group(0), f'<title>{E(title)}</title>\n' + block(path, title, desc, extra), 1)
    return src

for f, (path, title, desc) in MAIN.items():
    p = f + '.html'; s = open(p, encoding='utf-8').read()
    open(p, 'w', encoding='utf-8').write(apply(s, path, title, desc))

urls = ['/', '/track', '/privacy', '/terms', '/cookies']
for old in glob.glob('*-tracking.html'): os.remove(old)
if os.path.isdir('couriers'): shutil.rmtree('couriers')
os.makedirs('sitemap', exist_ok=True)
smap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for u in urls: smap.append(f'  <url><loc>{BASE}{u}</loc><lastmod>{TODAY}</lastmod></url>')
smap.append('</urlset>')
open('sitemap/sitemap.xml', 'w', encoding='utf-8').write('\n'.join(smap) + '\n')
if os.path.exists('sitemap.xml'): os.remove('sitemap.xml')
open('robots.txt', 'w', encoding='utf-8').write(f'User-agent: *\nAllow: /\n\nSitemap: {BASE}/sitemap/sitemap.xml\n')

vj = json.load(open('vercel.json', encoding='utf-8'))
vj.pop('rewrites', None)
vj['headers'] = [h for h in vj.get('headers', []) if h.get('source') != '/couriers/(.*)']
open('vercel.json', 'w', encoding='utf-8').write(json.dumps(vj, indent=2, ensure_ascii=False) + '\n')
print(f'{len(MAIN)} pages tagged, {len(urls)} urls in sitemap')

import subprocess, sys
subprocess.run([sys.executable, 'tools/make-404.py'], check=True)   # keep 404.html in step with the other pages
