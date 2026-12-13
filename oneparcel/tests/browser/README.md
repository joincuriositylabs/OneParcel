# Browser smoke test

Run this before every deploy. It opens the site in a real browser (desktop and phone size, dark and light, English, Hindi and Bengali) and checks that nothing is broken.

```
pip install playwright
playwright install chromium
python3 tests/browser/smoke.py            # full run, about 2 minutes
python3 tests/browser/smoke.py --quick    # one language and theme, under 1 minute
```

Run it from the site folder. It starts its own local server, so nothing needs to be deployed, and it never contacts a courier (the address that would have opened is recorded instead).

What it checks: all pages load with no script errors, blocked files or sideways scrolling; all 16 couriers open the right site with the number and the `utm_source` tag; recents, bulk, paste/clear, the DTDC warning, the scan button without a camera, theme and language; share links (number after the `#`, never sent to the server); Auto Detection from a number or a shared SMS; the privacy banner (including withdrawing consent); the 404 page; the easter eggs; the installable app and sharing a message to it; and `node tests/detect.test.js`.

A FAIL line says what went wrong. Exit code is 1 if anything failed, 2 if Playwright is not installed.
