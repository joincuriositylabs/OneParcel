<div align="center">

<img src="oneparcel/logo/oneparcel-logo.svg" alt="OneParcel" width="260"/>

### One page for every courier.

Enter your tracking number. OneParcel opens the official tracking page of the right courier for you, in one tap, with no ads and no sign-up.

<br/>

![Courier count](https://img.shields.io/badge/couriers-15-e10600?style=flat-square)
![Languages](https://img.shields.io/badge/languages-EN%20%C2%B7%20%E0%A4%B9%E0%A4%BF%20%C2%B7%20%E0%A6%AC%E0%A6%BE-111111?style=flat-square)
![Runtime dependencies](https://img.shields.io/badge/runtime%20dependencies-0-111111?style=flat-square)
![Build step](https://img.shields.io/badge/build%20step-none-111111?style=flat-square)
![Hosting](https://img.shields.io/badge/hosted%20on-Vercel-000000?style=flat-square&logo=vercel)

[Features](#features) · [Supported couriers](#supported-couriers) · [Auto Detection 2.0](#auto-detection-20) · [Getting started](#getting-started) · [Deploying](#deploying) · [Extending OneParcel](#extending-oneparcel) · [Privacy](#privacy-and-data) · [Contributing](#contributing)

</div>

---

## Why OneParcel

Every online order ships with a different courier, and every courier has its own tracking site, its own number format and its own quirks. People end up searching, guessing and pasting numbers into the wrong place.

OneParcel removes that step:

1. **Paste** a tracking number, a tracking link or the SMS you received.
2. **We find the courier.** Auto Detection 2.0 recognises the format, or you pick the courier yourself.
3. **One tap** opens the courier's own official tracking page with your number already filled in.

OneParcel never stores or processes your parcel data on a server. Your tracking numbers stay in your browser, and the tracking itself always happens on the courier's official website.

## Features

**Tracking**
- 15 couriers in one place, each with its own colour, number format and tracking link.
- **Auto Detection 2.0:** works out the courier from a number, a pasted link or a pasted SMS, and shows the likely options when it is not sure. See [how it works](#auto-detection-20).
- **Detect & track on the homepage:** paste a number, link or SMS in the hero. A clear match opens the courier's page straight away; otherwise you pick from the likely couriers.
- **Bulk tracking:** paste many numbers, one per line, and open them all at once.
- **QR and barcode scanner:** scan the label on the parcel with the phone camera.
- **Recent shipments:** the last five numbers, with pinning and your own labels, kept on your device.
- **Share a tracking link:** copy the courier's direct tracking link for a number, ready to send to someone.
- **Deep links:** `/track?courier=delhivery` opens the tracker with that courier already selected.
- **Courier-specific help:** clear notes where a courier needs extra steps (a CAPTCHA on Xpressbees and DTDC, BlueDart's site being occasionally unavailable, couriers that must be tracked on their own site).

**Support the project**
- A Support page with UPI payment: app deep links on Android, a list of UPI apps on iPhone (GPay, PhonePe, Paytm, BHIM, CRED, other), and a QR code with a copy-able UPI ID everywhere else.
- A **Suggestions** page: a form that sends ideas, courier requests and bug reports straight to the team via Web3Forms.

**Experience**
- **Three languages:** English, Hindi (हिन्दी) and Bengali (বাংলা), chosen automatically from the browser and switchable in one tap.
- **Dark and light themes**, remembered between visits.
- **Racing-inspired design:** bold italic headlines, a red accent, chequered strips, cut-corner buttons, a live-style courier timing board and a scrolling courier ticker.
- **Mobile first:** large tap targets, 16px inputs (no iOS zoom), layouts designed for screens from 320px wide.
- **Accessibility basics:** labelled controls, live status messages for forms and results, and keyboard-friendly forms.

## Supported couriers

| Courier | Number box | Notes |
|---|:---:|---|
| BlueDart | Yes | Notice: their site is sometimes unavailable; the same AWB can be tried on DHL |
| DTDC | Yes | Their site asks for a CAPTCHA; a notice explains it |
| Delhivery | Yes | |
| Ekart | Yes | |
| DHL | Yes | |
| Xpressbees | Yes | Their site asks for a CAPTCHA; a notice explains it |
| Valmo | Yes | |
| FedEx | Yes | |
| Aramex | Yes | |
| UPS | Yes | |
| Amazon Shipping | Yes | Amazon Transportation Services numbers |
| Pico Xpress | Yes | |
| Shadowfax | Redirect only | Opens their site; copy the number there |
| India Post | Redirect only | Opens their site; copy the number there |
| Shiprocket | Yes | Optional: the same AWB can be tracked on the courier's own site |

> OneParcel is an independent project and is **not affiliated with, endorsed by or sponsored by** any courier. Courier names and logos belong to their owners. Tracking always happens on the courier's official website.

## Auto Detection 2.0

Auto Detection answers one question: *which courier does this belong to?* It combines several signals and ranks the couriers, instead of guessing from one rule.

| Signal | Example | Result |
|---|---|---|
| Courier link | `https://picoxpress.com/shipment/track/140101169130` | Courier and number are read from the link |
| SMS or e-mail text | "Shipped via Delhivery, AWB 3589…" | Courier name and number are picked out of the text |
| Unique number format | `1Z…` (UPS), `…IN` (India Post), `FMPP…` (Ekart), `VL…` (Valmo), `SF…NWM` (Shadowfax), `TBA…` (Amazon) | Marked as **Best match** |
| Number shape | 12 digits starting `37` → Amazon, 15 digits starting `35` → Delhivery | Ranks the likely courier first |
| **Learning on your device** | You open a number's courier page once | The next number of the same shape ranks that courier first |

**Design rules**
- Plain-digit numbers are shared between couriers, so they are shown as a ranked **list**, never as a certain answer. Only a link, a courier name or a unique format gets "Best match".
- Learning only changes the *ranking*. It can never turn a guess into a "Best match".
- Nothing leaves the browser. Learned shapes are stored in `localStorage`.

**Training and testing.** Every real tracking number we have collected lives in [`tests/detect.test.js`](tests/detect.test.js) together with its courier. When a number is detected wrongly, add it there, fix the rules in [`js/detect.js`](js/detect.js), and run:

```bash
node tests/detect.test.js
```

## Tech stack

| | |
|---|---|
| **Front end** | Plain HTML, CSS and JavaScript. No framework, no bundler, no transpiler |
| **Runtime dependencies** | None. Everything is hosted on this site, including the fonts and the [jsQR](https://github.com/cozmo/jsQR) fallback used by the scanner in browsers without a built-in `BarcodeDetector` (`js/vendor/`) |
| **Hosting** | Vercel (static), clean URLs (`/track`, `/support`, `/suggest`) |
| **Forms** | [Web3Forms](https://web3forms.com) |
| **Analytics** | Vercel Web Analytics, loaded **only after the visitor allows it** (see [Privacy and data](#privacy-and-data)) |
| **Fonts** | Syne, DM Sans, DM Mono and Noto Sans (Hindi, Bengali), self-hosted in `fonts/` (SIL Open Font License). No request goes to Google |
| **Storage** | `localStorage` only (see [Privacy](#privacy-and-data)) |

No build step means what you see in the repository is exactly what is deployed.

## Project structure

```
oneparcel/
├── index.html            Landing page
├── track.html            Tracker: Auto Detection card, courier picker, tracker card
├── support.html          Support page (UPI payments)
├── suggest.html          Suggestions form
├── css/
│   ├── base.css          Design tokens, resets, page background
│   ├── nav.css           Header and footer
│   ├── hero.css          Hero headline
│   ├── landing.css       Landing page base styles
│   ├── home.css          Landing page redesign: hero, timing board, ticker, grid, steps, cards
│   ├── tracker.css       Tracker card, Auto Detection card
│   ├── recent.css        Recent shipments
│   ├── modals.css        Scanner and dialogs
│   ├── features.css      Shared components
│   ├── support.css       Support page
│   ├── suggest.css       Suggestions form
│   └── f1.css            Racing theme shared by every page (overrides tokens)
├── js/
│   ├── i18n.js           Translations (EN, HI, BN) and language menu
│   ├── theme.js          Dark / light theme
│   ├── nav.js            Header behaviour shared by every page (fit, button on scroll)
│   ├── couriers.js       The courier catalogue (names, colours, tracking links)
│   ├── detect.js         Auto Detection engine and learning
│   ├── autodetect.js     The Auto Detection card
│   ├── tracker.js        Tracker logic, bulk tracking, share link
│   ├── recent.js         Recent, pinned and labelled shipments
│   ├── qr.js             Camera scanner
│   ├── qrgen.js          QR code generator (UPI QR)
│   ├── landing.js        Landing page: headline word, courier grid, timing board, ticker, counters
│   ├── quick.js          Homepage "Detect & track" box
│   ├── support.js        UPI payment flow
│   ├── suggest.js        Suggestions form (with consent box)
│   ├── consent.js        Analytics choice: nothing loads until the visitor allows it
│   ├── a11y.js           Pause animations, keyboard help for the language menu and scanner
│   ├── vendor/jsQR.js    Barcode fallback (Apache-2.0), hosted here, never from a CDN
│   └── pwa.js            Install prompt helper
├── tests/
│   └── detect.test.js    Detector test suite (real tracking numbers)
├── logo/                 Brand assets (SVG and PNG)
├── favicon/              Browser and home-screen icons
├── tools/
│   ├── make-logo.py      Rebuilds logo files, header/footer logo and icons
│   └── wordmark-path.txt Outlined "OneParcel" wordmark
├── sw.js                 Clean-up worker (see note below)
├── vercel.json           Clean URLs and headers
└── CHANGES.md            Release notes
```

Scripts are plain `<script>` tags that share one global scope, loaded in the order each page lists them (`i18n.js` always first). That is deliberate: it keeps the project buildless.

> `sw.js` removes a service worker that an earlier experiment may have installed in some browsers. It does nothing for new visitors and can stay.

## Getting started

You need nothing installed to read the code. To run it locally you need a static server that supports **clean URLs** (the site links to `/track`, not `/track.html`).

```bash
# Option 1: any machine with Node.js
npx serve .

# Option 2: identical to production
npx vercel dev
```

Then open `http://localhost:3000`.

A plain `python3 -m http.server` also works for individual pages (`/index.html`, `/track.html`), but links between pages need clean-URL support.

**Run the tests**

```bash
node tests/detect.test.js
```

## Configuration

| What | Where | Notes |
|---|---|---|
| UPI ID and payee name | `js/support.js` (`UPI_ID`, `PAYEE`) | Used for the UPI links, QR code and copy button |
| Suggestions inbox | `js/suggest.js` (`WEB3FORMS_KEY`) | A Web3Forms access key. It is public by design and can only send messages to its owner's inbox |
| Analytics | `js/consent.js` | Vercel Web Analytics loads only after the visitor presses "Allow analytics". Remove the `consent.js` script tags to disable it completely |
| Colours and tokens | `css/base.css`, `css/f1.css` | The racing theme overrides the base tokens |
| Courier colours and links | `js/couriers.js` | One entry per courier |

## Deploying

OneParcel is a static site, so any static host works. On Vercel:

1. Import the repository as a new project.
2. Framework preset: **Other**. Build command: none. Output directory: the repository root.
3. Deploy. [`vercel.json`](vercel.json) already enables clean URLs.

Every push to the main branch then deploys automatically.

## Extending OneParcel

### Add a courier

1. **`js/couriers.js`**: add an entry (copy a similar courier). Set `name`, the i18n keys, the `url(v)` function that builds the tracking link, and the colour tokens. Use `redirectOnly: true` if the courier's site cannot take a number from the link.
2. **`track.html`**: add a `courier-btn` button in the courier picker (`id="btn-<key>"`, `onclick="selectCourierAnimated('<key>')"`).
3. **Footers**: add the courier's link to the footer list in `index.html`, `track.html`, `support.html` and `suggest.html`.
4. **`js/landing.js`**: add the key to `ORDER` to place it in the landing grid and the changing headline. The timing board and ticker are built from `couriers.js` automatically.
5. **`js/detect.js`**: teach Auto Detection about it: its website in `HOSTS`, its name in `NAMES`, and its number format in `RULES`.
6. **`tests/detect.test.js`**: add a real number with its courier, then run the tests.

Long courier names fit best with the short button label `btnTrackName` ("Track {name}") instead of `btnTrack`.

### Add a language

1. **`js/i18n.js`**: add the language to `LANGS` and copy the `en` block to a new key, translating every string. Every language must have every key.
2. The inline script at the top of each page's `<head>` lists the supported codes; add the new code there too.
3. For scripts that need a special font, add a trimmed `.woff2` file to `fonts/` and an `@font-face` rule to `css/fonts.css` (see `tools/make-fonts.md`).

### Change the look

Colours, spacing and radii are CSS variables in `css/base.css`. `css/f1.css` is the racing theme layered on top: remove its `<link>` from the pages to return to the base design.

### Brand assets

The logo (an original design: red italic "OP" under a speed bar, with the wordmark below) is in [`logo/`](logo/):

| File | Use |
|---|---|
| `oneparcel-logo.svg` / `.png` | Full logo on light backgrounds |
| `oneparcel-logo-white.svg` / `.png` | Full logo on dark backgrounds |
| `oneparcel-mark.svg` / `.png` | The OP mark alone (avatars, small spaces) |

To regenerate the logo files, the header and footer logo, and the favicon from one place:

```bash
pip install playwright pillow && playwright install chromium
python3 tools/make-logo.py
```

## Privacy, legal and accessibility

OneParcel is built to know as little as possible. The site publishes a [Privacy policy](privacy.html), [Terms](terms.html), [Cookie policy](cookies.html) and [Refund policy](refunds.html). They are generated by `tools/make-legal.py`: edit the wording there, never in the HTML, and keep it true to what the site really does. **Read [`LEGAL-NOTES.md`](LEGAL-NOTES.md) before launch:** it lists the assumptions and open points a lawyer should review. It is not legal advice.

- **No accounts, no cookies, no ads.**
- **Tracking numbers never reach OneParcel servers.** They are used in the browser to open the courier's own website.
- **Analytics are opt-in.** Vercel Web Analytics loads only if the visitor presses "Allow analytics". "No thanks", Do Not Track and Global Privacy Control all mean no. "Privacy settings" in every footer reopens the choice.
- **No third-party requests.** Fonts and scripts are hosted on the site. A Content-Security-Policy in `vercel.json` makes browsers refuse any other source. The only outside connection is Web3Forms, for the Suggestions form, which needs a ticked consent box.
- **Camera:** the scanner reads the camera feed locally. Nothing is uploaded.
- **Accessibility:** skip link, visible keyboard focus, labelled forms, a keyboard-friendly language menu and scanner dialog, "Pause animations" for moving content, and colours checked against WCAG AA contrast. The site passes automated axe-core checks (WCAG 2.2 AA rules) on every page in both themes. Run it again after design changes.

What is saved on a visitor's device (`localStorage`; the Cookie policy lists the same items):

| Key | Purpose |
|---|---|
| `oneparcel_theme` | Dark or light theme |
| `oneparcel_lang` | Chosen language |
| `op_consent` | The answer about visit statistics |
| `op_motion` | Whether animations are paused |
| `courier_tracker_recent` | Last five tracking numbers |
| `courier_tracker_pinned` | Numbers pinned by the visitor |
| `courier_tracker_labels` | Names the visitor gave to numbers |
| `op_learn` | Number shapes Auto Detection learned from the visitor's choices |
| `pwa_dismissed` | Remembers a dismissed install banner |

If you add anything new that stores or sends data, update the policies in `tools/make-legal.py` first.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari (desktop, Android and iOS). The camera scanner needs HTTPS and camera permission. UPI payment links open apps installed on the phone, so they only work on a device that has a UPI app.

## Contributing

Ideas, courier requests and bug reports are welcome, from anyone:

- **Quick:** use the [Suggestions page](suggest.html) on the site.
- **Code:** open an issue first for anything bigger than a small fix, so we can agree on the approach.

Ground rules for code changes:

- Keep it **buildless and dependency-free**: plain HTML, CSS and JavaScript.
- Keep it **fast**: no large libraries, no render-blocking additions.
- Keep it **translated**: every user-facing string goes through `i18n.js` in all three languages.
- Keep it **tested**: detection changes need a real number added to `tests/detect.test.js`.
- Check **dark and light themes** and a **phone-sized** and a **desktop** width before opening a pull request.
- Use clear commit messages in the imperative ("Add Pico Xpress courier").

**Pull request checklist**

- [ ] `node tests/detect.test.js` passes
- [ ] No new third-party request, cookie or stored data (and the policies still match)
- [ ] No console errors on any page, including `/privacy`, `/terms`, `/cookies`, `/refunds`
- [ ] New text exists in English, Hindi and Bengali
- [ ] Looks right in dark and light themes on a phone-sized screen
- [ ] `CHANGES.md` updated

## Roadmap

Ideas under consideration, not promises:

- More couriers (the ones people ask for most, via the Suggestions page).
- More languages.
- Smarter Auto Detection as more real tracking numbers are collected.
- Installable app experience.

## Release notes

See [`CHANGES.md`](CHANGES.md).

## Credits

Created by **Tausique**. Powered by **[CuriosityLabs](https://joincuriositylabs.vercel.app)** (join us at joincuriositylabs.vercel.app).

Fonts: Syne, DM Sans, DM Mono and Noto Sans (SIL Open Font License, self-hosted). Barcode fallback: jsQR (Apache-2.0). Full notices: [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).

## License

Proprietary. © CuriosityLabs. All rights reserved.
