# OneParcel: what changed

## UPI payment on iPhone (support page)
- Safari on iOS ignores the generic `upi://` link, so the pay button now opens a list of apps
  (Google Pay, PhonePe, Paytm, BHIM, CRED, other). Each tile has its own link with the amount filled in.
- Android keeps the standard UPI link. Desktop keeps the QR code.
- Opened from inside Instagram / WhatsApp etc.: a hint explains that those browsers block app links.
- Code: `js/support.js` (IOS_APPS list), `support.html`, `css/support.css`.

## Auto Detection 2.0 (track page, its own card)
- Paste a number, a tracking link or an SMS. Shows the likely couriers; Track opens the courier's page,
  "Use in tracker below" fills the tracker.
- Code: `js/detect.js` (rules), `js/autodetect.js` (card), card markup in `track.html`.
- To fix or add a number format, edit `RULES` in `js/detect.js`.
  Plain-digit formats are guesses, so they are always shown as a list; only links, courier names
  and unique prefixes get "Best match".

## New couriers
- Pico Xpress and Shiprocket (`js/couriers.js`, track buttons, footers, detection). Shiprocket shows a note that it is optional and the AWB can be tracked on the courier's own site.

## Training the detector
- `tests/detect.test.js` holds every real tracking number we have, with its courier. Run `node tests/detect.test.js`
  after any change to `js/detect.js`. When a number is detected wrongly, add it to `SAMPLES` and fix the rules until it passes.
- `SEEDS` in `js/detect.js` records number shapes (length + first two digits) confirmed from real shipments.
- Learning on the visitor's own device: when someone opens a courier's page for a number, or sends it to the
  tracker, that number shape is remembered (browser storage only, nothing is sent anywhere) and the next similar
  number ranks that courier first, tagged "Learned from you".

## Note
The speed upgrade (src/ build, self-hosted fonts, service worker) was rolled back at the owner's request.
`sw.js` here only removes that service worker from browsers that already received it; it can stay.

## F1 style
- New theme layer `css/f1.css` (loaded last on every page). It only restyles; no features changed.
- Racing red default accent (courier colours still take over, like team colours), carbon-fibre background in dark mode,
  light-weight stripes in light mode.
- Chequered-flag strip under the header and above the footer, red rules, speed lines behind the hero.
- Start lights in the header on desktop: five lights come on one by one, then go out.
- Cut-corner buttons, sharp panels, italic headlines (English only; Hindi and Bengali stay upright).
- Courier lists are numbered like a timing tower (01, 02 ...).
- No F1 logos, marks or fonts are used.

## OneParcel logo
- New logo in the style of a motorsport emblem: slanted red "OP" letters under a long speed bar, with the OneParcel
  wordmark beneath (the wordmark is outlined from Syne, so it looks the same everywhere). It is an original design, not the F1 logo.
- Header: the OP mark. Footer: the full lockup (mark + wordmark, wordmark follows the light/dark theme).
- `logo/` holds the files to download: `oneparcel-logo.svg/.png` (dark wordmark), `oneparcel-logo-white.svg/.png`
  (for dark backgrounds) and `oneparcel-mark.svg/.png` (OP only). Favicon and the iPhone home-screen icon use the mark.
- `tools/make-logo.py` rebuilds all of these (logo files, header and footer, favicon) from one place.

## Logo everywhere
- The mark is now centred exactly over the OneParcel wordmark (the slanted letters used to sit slightly to the right).
- The full lockup (mark + wordmark) is used in the header (48px, 40px on phones) and the footer; the wordmark follows the light/dark theme.
- Browser-tab icon: the OP mark on a dark square. iPhone home-screen icon: the full lockup.
- Fixed: the logo hover effect and the phone-size rule in `css/f1.css` had been overwritten by an earlier edit.
- All logo files in `logo/` were regenerated with the centred mark (`python3 tools/make-logo.py`).

## Suggestions form
- New page `suggest.html` (opens at /suggest): type of suggestion, message, optional name and email, sent to Web3Forms
  with your access key (it is set in `js/suggest.js`). Messages arrive in your inbox with the subject "New suggestion for OneParcel".
- Checks before sending (message length, email format), a hidden spam trap, the button locks while sending, and results show as a
  message on the page (no pop-up). English, Hindi and Bengali.
- A "Suggestions" button in the footer of every page links to it. The footer courier list is now the same on all pages.

## README
- Rewrote `README.md` as full project documentation: features, couriers, Auto Detection, structure, setup, deployment, how to extend, privacy and contributing.
