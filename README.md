<div align="center">

<img src="oneparcel/logo/oneparcel-logo-white.svg" alt="OneParcel" width="260"/>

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
| **Runtime dependencies** | None. (If a browser has no built-in `BarcodeDetector`, the scanner loads [jsQR](https://github.com/cozmo/jsQR) from jsDelivr on demand) |
| **Hosting** | Vercel (static), clean URLs (`/track`, `/support`, `/suggest`) |
| **Forms** | [Web3Forms](https://web3forms.com) |
| **Analytics** | Vercel Web Analytics (privacy friendly, no cookies) |
| **Fonts** | Syne, DM Sans and DM Mono from Google Fonts, plus Noto Sans for Hindi and Bengali |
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
│   ├── suggest.js        Suggestions form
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
| Analytics | `<script>` tags in each page's `<head>` | Vercel Web Analytics; remove the tags to disable |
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
3. For scripts that need a special font, add it to the Google Fonts link in each page's `<head>`.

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

## Privacy and data

OneParcel is built to know as little as possible.

- **No accounts, no cookies, no ads.**
- **Tracking numbers never reach OneParcel servers.** They are used in your browser to open the courier's own website.
- **Analytics** are aggregate page views from Vercel Web Analytics.
- **Camera:** the scanner reads the camera feed locally in the browser. Nothing is uploaded.
- **Suggestions:** what you type in the form (and the optional name and e-mail) is sent through Web3Forms to the team's inbox. Do not include passwords or sensitive details.

What is saved on your device (`localStorage`):

| Key | Purpose |
|---|---|
| `oneparcel_theme` | Dark or light theme |
| `oneparcel_lang` | Chosen language |
| `courier_tracker_recent` | Your last five tracking numbers |
| `courier_tracker_pinned` | Numbers you pinned |
| `courier_tracker_labels` | Names you gave to numbers |
| `op_learn` | Number shapes Auto Detection learned from your choices |
| `pwa_dismissed` | Remembers a dismissed install banner |

Clearing the site's data in your browser removes all of it.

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
- [ ] No console errors on `/`, `/track`, `/support`, `/suggest`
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

Created by **Tausique**. Powered by **CuriosityLabs**.

Fonts: [Syne](https://fonts.google.com/specimen/Syne), [DM Sans](https://fonts.google.com/specimen/DM+Sans), [DM Mono](https://fonts.google.com/specimen/DM+Mono) and [Noto Sans](https://fonts.google.com/noto), all under the SIL Open Font License. Optional scanner fallback: [jsQR](https://github.com/cozmo/jsQR) (Apache-2.0).

## License

Proprietary. © CuriosityLabs. All rights reserved.
