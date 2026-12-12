#!/usr/bin/env python3
"""Builds 404.html (Vercel shows it for any address that does not exist) from the frame of terms.html.
Run after tools/make-legal.py:   python3 tools/make-404.py      (tools/make-seo.py runs it for you)
It uses <base href="/"> so the styles, scripts and links work at any wrong address, even a deep one like /a/b/c."""
import re, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
h = open('terms.html', encoding='utf-8').read()
h = re.sub(r'<!-- seo:start -->.*?<!-- seo:end -->\n?', '', h, flags=re.S)
h = re.sub(r'<meta name="description"[^>]*>\n?', '', h)
h = re.sub(r'<title>.*?</title>', '<title>Page not found · OneParcel</title>\n<meta name="robots" content="noindex"/>', h, count=1, flags=re.S)
h = h.replace('<meta name="viewport" content="width=device-width, initial-scale=1.0"/>', '<meta name="viewport" content="width=device-width, initial-scale=1.0"/>\n<base href="/"/>', 1)
h = h.replace('<a class="skip-link" href="#main"', '<a class="skip-link" href="#main" onclick="document.getElementById(\'main\').focus();return false"', 1)
main = '''<main id="main" tabindex="-1" class="support nf">
  <p class="nf-code" aria-hidden="true">4<span class="nf-wheel">0</span>4</p>
  <h1 data-i18n="nfTitle">Wrong turn.</h1>
  <p class="support-lead" data-i18n="nfText">This page is not on the grid. Track your parcel from the tracker instead.</p>
  <p class="nf-joke" role="status"></p>
  <div class="nf-actions"><a class="nf-btn nf-primary" href="track" data-i18n="navTrack">Track a parcel</a><a class="nf-btn" href="./" data-i18n="nfHome">Back to home</a></div>
</main>'''
h, n = re.subn(r'<main id="main".*?</main>', lambda m: main, h, count=1, flags=re.S); assert n == 1
open('404.html', 'w', encoding='utf-8').write(h)
print('404.html written,', len(h), 'bytes')
