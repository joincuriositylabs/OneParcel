# Latest (tracking page redesign)

- **Installable app:** added `manifest.webmanifest` (name, colours, three icons including `favicon/op-512.png` and a maskable one) and a link to it on every page. Phones can now "Install app" / "Add to Home screen" with the OP icon, and the install banner code that was already on the site has something to work with.
- **Share an SMS into OneParcel (Android):** once the app is installed, OneParcel appears in the phone's Share menu. `sw.js` (now a tiny helper, no caching) receives the shared text on the device and opens `/track#share=...`; the tracker runs Auto Detection on it and removes it from the address bar. The text is never sent to a server. The helper is registered only after the app is installed or opened as an app (`js/nav.js`), so ordinary visitors load no service worker. Measured on a throttled phone, registering it for everyone added about 130 ms to first paint on the track page, so it is off by default; to switch it on (it also lets browsers show the in-page install banner), change the line `if (... standalone ...) register();` in `js/nav.js` to `register();`.
- Privacy and cookie pages now describe the shared-message helper (`tools/make-legal.py`).
- **Tests you can rerun:** `tests/browser/smoke.py` (52 checks; see `tests/browser/README.md`) plus the existing `tests/detect.test.js`.

- **Easter eggs** (all in `js/nav.js`, no extra files; nothing is saved or sent; English, Hindi and Bengali; skipped animations when "Pause animations" is on or the device asks for reduced motion):
  - Parcel rain: just type `rain`, or triple-click (triple-tap on a phone) the big headline. The Konami code (↑ ↑ ↓ ↓ ← → ← → B A) still works too.
  - Typing "vroom" (outside a box) sends a red racing stripe across the top.
  - More typed words (outside a box): `chai` (cups of tea rise), `party` (confetti), `pit` (a pit-stop time), `namaste` (a greeting).
  - Flip the theme 8 times quickly: disco mode for a few seconds (8 is even, so the theme ends where it started).
  - Sit idle for 45 seconds on the tracker: a gentle "Still there?" nudge, once per visit.
  - Five quick clicks on the footer logo: "Box, box, box!" and the logo spins.
  - Silly tracking numbers (1234567890, all zeros, same digit repeated) get a joke, and tracking still goes ahead. The joke waits until you are back on the tab (the courier opens in a new tab and takes you away), so you actually see it.
  - 404 page: click the big 404 to spin the 0 and get a new joke each time.
  - The tab title says "Come back! Your parcel misses you" when you switch away (not on the legal or 404 pages).
  - A friendly note in the browser console.

- **404 page:** `404.html` is a branded "Wrong turn." page (red 404, Track a parcel and Back to home buttons, header and footer, dark and light, English/Hindi/Bengali). Vercel shows it automatically for any address that does not exist, including deep ones like `/a/b/c`. It is built by `tools/make-404.py` from the frame of the terms page (run by `tools/make-seo.py`, so run `make-legal.py` first, then `make-seo.py`).

- **Launch-day checks:** all pages, in dark and light, English/Hindi/Bengali, desktop and phone: no script errors, failed requests or security-policy blocks. All 16 couriers, bulk, recents, QR, keyboard use, language and theme tested; 24 detection unit tests pass.
- **Shared links no longer send the number to the host:** "Share tracking link" now makes `track?courier=bluedart#awb=...`. Browsers never send the part after `#` to a server, and the page removes it from the address bar after reading it. Old `?awb=` links still work. The privacy policy now describes share links and the `utm_source` label on courier links.
- **Legal pages:** `tools/legal-skeleton.html` now has the current footer (Refer a friend, no courier list). Before this, rebuilding the legal pages with `tools/make-legal.py` would have brought the old footer back.
- Tile codes (BLU, DTD...) are hidden from screen readers, so each tile is read as just the courier name.

- **Cookie banner:** saying "No thanks" after earlier saying "Allow" now stops analytics straight away (the page reloads, and other open tabs follow). Before, the analytics script that was already running kept going until the visitor left the page. A first-time "No thanks" never loaded analytics and still doesn't.
- **Sitemap folder:** the sitemap is now `sitemap/sitemap.xml` (listed in `robots.txt`). There are no separate per-courier pages: the site uses the one `track` page.

- **Speed:** the new styles and scripts were folded into files the pages already load (track styles into `css/track-v2.css`, refer/after-tracking scripts into `js/nav.js`), so they add no extra requests. Measured on a throttled phone, the track page now loads as fast as the original.
- **Search and sharing:** every page has a description, canonical address and share-preview tags (title, text and a 1200x630 image, `logo/og-image.png`), so shared links look right in WhatsApp, Instagram and Google. Adds `sitemap.xml` and `robots.txt`.
- **Number only:** `track?awb=...` with no courier runs Auto Detection on the number.
- Refresh the search tags, sitemap and robots.txt with `python3 tools/make-seo.py` after changing a page title or the site address (it holds `BASE`). Rebuild the legal pages with `tools/make-legal.py` first, then run `make-seo.py`. The preview image comes from `tools/og-source.html`.

- After a courier's page opens (Track, bulk, Recent, quick track, auto-detect), a small card asks "Found your parcel?" with **Give feedback** (opens the feedback form) and **Refer a friend** (`js/postTrack.js`). It waits until the person is back on the tab, shows once, then stays away for 7 days if closed or 30 days if used. The only thing saved is that date (`op_ask`, now listed in the Cookie policy). Translated in English, Hindi and Bengali.

- Scroll bar is red (#b3140f) on every page (`css/v3.css`).

- New "Refer a friend" button in the footer of every page (`js/refer.js`). On phones and tablets it opens the share sheet with a short message and `/?ref=friend`; on desktop it copies that link and shows "Link copied". Translated in English, Hindi and Bengali.

- The courier name list is removed from the footer of every page.

- "Share tracking link" copies the link and on phones and tablets opens only the device share sheet (WhatsApp, Messages, Mail...), with no copying. On desktop it copies the link and shows "Link copied".

- Every link out to a courier now ends in `utm_source=oneparcel.vercel.app` (added once in `js/couriers.js`, so Track, bulk, Recent, quick track and auto-detect all get it). Change `UTM_SOURCE` there if the domain changes.

- "Share tracking link" now copies a OneParcel link (`track.html?courier=bluedart&awb=...`) instead of the courier's own website. Opening it selects the courier and fills in the number, ready to track.

- Courier picker is now a grid of tiles, each with a large team-colour code and the courier name; the 01/02/03 progress bar is removed from the pit wall.

- Tracking page redesigned in the homepage's timing-board style (`css/track-board.css`, loaded last, only on `track.html`): left-aligned headline, auto detection as one bar with the button beside the box, the courier picker as one board with hairline rows and a team-colour code, and a console on the right with a top edge in the chosen courier's colour. No script changes; all buttons, ids and languages work as before.

# Latest (hero buttons on phones)

- "Open full tracker" and "See couriers" now sit side by side on one row on phones, each label on a single line (checked down to 320px wide). In Hindi/Bengali the labels may wrap if they need to.

# Latest (phone layouts)

- Phones keep the website's exact card design and all text. Only the reading layout changes: Sector 01 courier cards, Sector 02 steps and Sector 03 features are sideways swipe rows (cards snap one at a time with the next one peeking in). Hero buttons "Open full tracker" / "See couriers" sit on one row. Tablets and desktop are unchanged.

# Latest (hero track)

- Removed the 5-6 dashes (the dashed start line) from the race-track drawing behind the hero. The track and the lapping car stay.

# Latest (loader timing)

- Loading screen: same original animation on every page, always shown for 1.4s (no sped-up version), and it no longer waits for every image/file to finish. Never later than 2.2s.

# Latest (suggestions link)

- Footer "Suggestions" link (and the matching link in the privacy page) now opens https://feedbackcuriositylabs.vercel.app/?tool=oneparcel.

# Latest (loader)

- Loading screen: "A CuriosityLabs Product" now fades in under the OP logo on every page.

# Latest (header)

- Header made smooth: the live background blur behind the fixed bar (re-drawn on every scroll frame) is replaced by a solid dark/light bar; on phones the links/button swap no longer animates widths while you scroll; the fit-to-width check now runs only when the screen width really changes (not when the browser bar slides) and at most once per frame.

# Latest (stats)

- Home stats (Couriers, Languages, Team members, Ads): removed the grow/pop at the end of the count-up. The numbers now count up and stay the same size.

# Latest (CuriosityLabs logo)

- Footer: the CuriosityLabs mark is now the new rocket-and-planet logo (`logo/curiositylabs-mark.svg`, traced to a sharp SVG, white on the card's black tile). Same file is used on every page.

# Latest (feedback link)

- "Suggestions" in the footer now opens https://feedbackcuriositylabs.vercel.app/ in a new tab.
- Removed the old suggestions page, its script and styles, the Web3Forms connection (also from the Content-Security-Policy) and all form text from the language files.
- Legal pages now describe contact through the feedback site and no longer mention Web3Forms or a form. `tools/legal-skeleton.html` replaces `suggest.html` as the shell for generating them.

# Latest (DPDP Act update, 4 December 2026)

- Privacy policy: new stand-alone notice under India's DPDP Act, 2023 (itemised table, plain language, also in Hindi and Bengali), rewritten rights, children, breach, transfers, complaints (Data Protection Board of India) and retention.
- Cookie card: states the choice is yours under the DPDP Act, links to the notice, saves the notice version with your answer.
- Grievance: acknowledged within 3 working days, answered within 30 days aim, never more than 90.

# Latest (motion and polish)

- Page loader: the OP mark draws itself, then the page fades in (`css/motion.css`, `js/motion.js`). Shorter after the first page of a visit. Skipped for reduced-motion and "Pause animations".
- Smoother animations: shared easing, exact transition properties instead of `all`, scroll reveal, scroll progress line, back-to-top button, soft fade between pages, courier tile lift and glow.
- Tracking page polish: courier-colour gradient on the entry box, bigger courier chip, button light sweep.

# Latest

- Removed the creator name from every page, the legal pages and the language files. Legal pages now name CuriosityLabs as operator.
- Removed the Support page, UPI payment code, QR generator, Support card on home and tracker pages, and the Refund policy page.
- Footer: new CuriosityLabs logo (`logo/curiositylabs-mark.svg`, swap the file to change it).
- Cookie banner opens by itself on the first visit, also when the browser sends Do Not Track / Global Privacy Control. Analytics stays off until "Allow analytics".

# OneParcel: what changed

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

## Header and icons
- Removed the start-lights (the row of red LED-style lights) from the header on every page.
- Safari favicon fix: new icon file names (`favicon/op-16.png`, `op-32.png`, `op-192.png`), a `/favicon.ico` at the site root,
  versioned links (`?v=3`), a Safari pinned-tab icon and a sized home-screen icon. Safari caches icons by file name and
  ignores SVG icons, so it kept showing the old one. To change the icon again, bump `ICON_VERSION` in `tools/make-logo.py` and rerun it.

## Big redesign: bolder F1 style
- Homepage rebuilt: a two-column hero with a "Detect & track" box (paste a number, link or SMS), a courier timing board that follows the
  headline, and a track with a car lapping behind it; a scrolling courier ticker; telemetry-style numbers; the courier list as a staggered
  starting grid (P1, P2 ...); a three-step "pit stop" section; six feature cards; a bold red closing band with a chequered edge.
- Whole site: bolder italic uppercase headlines (English), kerb and chequer details, cut-corner buttons with a light sweep, sharper panels,
  sector labels ("SECTOR 01 · THE GRID"). Hindi and Bengali keep upright, normal-case text.
- Tracker page: shorter headline so the Auto Detection card and courier picker are on screen straight away; subtitle updated.
- "How it works" now describes Auto Detection. New text added in English, Hindi and Bengali.
- Lighter to draw: removed the full-screen noise layer, a softer header blur, and the header now appears when the page is built (not after the
  whole load event). The analytics script loads without blocking.
- New files: `css/home.css`, `js/quick.js`. `css/f1.css` was rewritten.

## DTDC, team stat, one design on every page
- **DTDC** added after BlueDart (15 couriers). Link: `dtdc.com/track-your-shipment/?awb=<AWB>`. A notice on its tracker card says DTDC
  asks for a CAPTCHA on their website (English, Hindi, Bengali). Auto Detection knows DTDC links, the name "DTDC" and the number format
  (digit + letter + 9 digits, e.g. `7D118600963`).
- **Homepage numbers:** "0 Sign-ups needed" is now **4 Team members**. The counters start the moment the numbers scroll into view,
  ease out over 1.5 seconds and give a small pop when they land.
- **One design everywhere:** the Tracker, Support and Suggestions pages now use the homepage's header, sector labels, headline style,
  panels, buttons, starting-grid courier picker and racing-red palette (Support and Suggestions no longer use amber).
  The header is identical on every page (`js/nav.js` and the header rules in `css/nav.css`).

## Footer, favicon and phone polish
  on every page. On the narrowest phones only the arrow shows beside the name.
- The P1, P2 ... numbers turn racing red on hover (homepage grid and tracker picker).
- Favicon: the icon is now a full square with no rounded corners. The old PNG icons had white corners baked in, which showed as a white
  border in some browsers. Icon links are versioned `?v=4`.
- Phones: the "SUGGESTIONS" / "SUPPORT" headline fits a 320px screen; nothing can scroll the page sideways; tap highlights are off and taps
  respond instantly; text size no longer jumps in landscape; on iPhones with a notch the content starts below the taller header and the
  footer clears the home bar; the stray start-line dashes in the homepage hero are hidden on phones.

## Legal, privacy and accessibility pass
- **New pages:** Privacy policy, Terms and Conditions, Cookie policy and Refund policy (`privacy.html`, `terms.html`, `cookies.html`,
  `refunds.html`), generated by `tools/make-legal.py`. Linked from every footer. Business and grievance contact details are on each page.
- **Consent:** visit statistics (Vercel Web Analytics) load only after "Allow analytics" (`js/consent.js`). Do Not Track and Global Privacy
  Control count as "no". "Privacy settings" in the footer reopens the choice. The Suggestions form needs a ticked consent box.
- **No third-party requests:** fonts are self-hosted (`fonts/`), the scanner fallback library is hosted in `js/vendor/`, external links
  carry `noopener noreferrer`, and a Content-Security-Policy plus other security headers are set in `vercel.json`.
- **Claims:** unsupported statements removed or softened in English, Hindi and Bengali (see `LEGAL-NOTES.md`). No reviews or ratings existed.
- **Accessibility:** skip link and main landmark on every page; visible keyboard focus; the language menu and scanner dialog work with the
  keyboard; "Pause animations" (also starts paused for people who ask their device for reduced motion); text colours raised to WCAG AA
  contrast (the faint grey text token, courier colours as text, text on yellow/orange buttons); readable disabled buttons; tap targets of
  at least 24px. axe-core reports zero violations on all eight pages.
- **Alignment:** the P-numbers (P1 ... P15) are a fixed column, so two-digit numbers no longer touch the courier names; the courier grid is
  one column on very narrow phones; the closing-band headline fits a 320px screen.
- **Other:** Support page says payments are voluntary and links the Refund policy and Terms; new `LEGAL-NOTES.md` (risk register and launch
  checklist) and `THIRD-PARTY-NOTICES.md`.

- Tracking page: headline +10% again. Pit wall redesigned: live progress bar on top, pulsing status pill, bigger entry field, timeline steps that light up (`js/pitwall.js`).

- New look (F1 identity, refined): `css/refine.css` loaded last on every page. Deeper carbon palette, glass nav with sliding link underline, one shared card style, red corner notch on stat tiles, faded ticker edges, depth on red buttons, red floor light in footer, matching legal pages.

- All-new look (`css/v3.css`, replaces the short-lived `refine.css`): modern F1 broadcast style. Flat deep black with one red glow, upright uppercase headlines, rounded hairline panels, courier-colour dots in timing-tower rows, slim ticker strip, rounded red closing panel, quiet glass nav. The carbon weave, chequered strips, cut corners and italic type are gone.
