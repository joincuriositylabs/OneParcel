# Legal notes and launch checklist (read before going live)

**This is a technical review, not legal advice.** Nobody can promise a website is "risk free", and laws differ by country and change. The policies on the site are accurate for what the site does today, but a qualified lawyer (ideally one who knows Indian IT and data-protection law) should read them before you rely on them. Review date of this document: 16 November 2026.

## 1. Do you need cookie consent?

**Short answer: not for cookies, because OneParcel sets none. Analytics is the grey area, so it is opt-in.**

| Item | Finding | What was done |
|---|---|---|
| Cookies | None are set by the site's own code. | The Cookie policy says so. After deploying, open the browser's developer tools (Application, Cookies) and confirm none appear. Hosts can add a technical cookie; the policy mentions this possibility. |
| `localStorage` (language, theme, recent numbers, etc.) | Stored on the device only, never sent to us, and used for features the visitor asks for. Generally treated as "strictly necessary / functional", which needs no consent in the EU/UK. | Every key is listed in the Cookie policy. Do not add anything that is used for tracking or advertising without asking first. |
| Vercel Web Analytics | Vercel describes it as cookie-free and not tracking across sites, and many sites run it without a banner. Regulators in some EU countries still treat any analytics as needing consent unless it is narrowly exempt. | It loads **only after "Allow analytics"**. "No thanks", Do Not Track and Global Privacy Control all mean no. "Privacy settings" in the footer reopens the choice. This is the safe default everywhere. |
| Google Fonts | The site loaded fonts from Google's servers, which sends every visitor's IP address to Google. A German court (Munich Regional Court, January 2022) held this unlawful without consent. | Fixed: all fonts are now hosted on the site (`fonts/`, with their licences). |
| jsDelivr (scanner fallback) | Loaded a script from a third-party CDN (also sends IP addresses). | Fixed: jsQR is hosted in `js/vendor/`. |
| Content-Security-Policy | Nothing stopped a future edit from adding a third-party script. | `vercel.json` now makes browsers block every source except this site and Web3Forms. |

## 2. Where personal data goes

| Flow | Who receives it | Notes |
|---|---|---|
| Tracking numbers, pasted links, SMS text | Nobody (processed in the browser) | When a visitor presses Track, the **courier's** website receives the number. Their policy applies. |
| Page requests | Vercel (host) | Standard server logs (IP address). Accept Vercel's data processing addendum (in your Vercel account settings). |
| Visit statistics | Vercel Web Analytics | Only after consent. Page addresses on OneParcel never contain a tracking number (the only parameter is `?courier=`). |
| Camera | Nobody (analysed on the device) | Permission is requested by the browser. |

## 3. Laws that may apply (flagged, not exhaustive)

The site is written for Indian visitors (rupees, UPI, Hindi and Bengali, Indian couriers), so India is assumed. The Terms are governed by Indian law. **Confirm this is right for you.**

| Law or rule | Does it affect you? | Status |
|---|---|---|
| India: Digital Personal Data Protection Act 2023 and Rules 2025 | Yes if you handle Indian visitors' personal data (name/email from the form, payment details). Law-firm summaries say the main duties (notice, consent, rights, grievance handling) start on **13 May 2027**. Verify the current dates. | Policies are written to that standard now: clear notice, consent tick box, withdrawal, rights, grievance contact. A notice must be available in English and the 22 scheduled languages once it applies: **the legal pages are English only today. Plan translations.** |
| India: IT Act 2000 and Intermediary Rules 2021 (grievance officer) | Possibly, depending on how the site is classed. Publishing a grievance contact is good practice either way. | Grievance contact published. **Add a real email address and the officer's full name if you can.** |
| India: Consumer Protection Act 2019 and E-Commerce Rules 2020 | Aimed at selling goods or services. OneParcel sells nothing, but the Refund policy is there so people know what happens to a payment. | Done. |
| India: GST and income tax | Money received through the Support page may count as income, and GST may apply above thresholds depending on how you operate. | **Ask a chartered accountant.** The Terms say support is a gift, not a purchase and not a tax-deductible donation. That wording describes the site; it does not decide your tax position. |
| India: UPI rules (NPCI) | Personal UPI IDs are designed for person-to-person payments. Regularly collecting money for a website this way may be treated as business use. I could not confirm the exact current rule. | **Ask your bank.** If support payments grow, consider a business/merchant account or a payment gateway that gives proper receipts. |
| EU/UK GDPR and ePrivacy/PECR | Apply when you target or monitor people in the EU/UK. The site is not aimed there, but anyone can open it. | Consent-based analytics, no third-party requests, rights and complaints sections cover this. |
| California (CCPA/CPRA) and other US states | Thresholds are probably not met. | The Privacy policy states nothing is sold or shared for advertising (true today). |
| US COPPA / children's data | The site is not for children and collects almost nothing. | Policy says not directed at children; no knowing collection under 18 without parental consent. |
| Accessibility (RPwD Act 2016 in India; European Accessibility Act for EU consumers; WCAG 2.2 AA is the usual yardstick) | Public-sector sites are most exposed. Small services may be exempt in the EU. | See section 5. |

## 4. Claims, reviews and business details

* **Fake reviews / ratings:** none exist. Nothing was removed.
* **Unsupported claims removed or softened (English, Hindi and Bengali):** "Always accurate, always up-to-date", "pulls tracking information directly from each courier's own system" (not true: it opens the courier's page), "no delays", "never lose your place", "will always be ad-free", "100% free and ad-free forever", "no middlemen", "Live shipment tracking", "Ads, ever". The site now says only what it does: it opens the official courier page, shows no ads today, and keeps tracking numbers in the browser.
* **Still on the site and true only while they stay true:** "15 couriers" (counted automatically), "3 languages", **"4 team members" (you stated this; keep it accurate)**, "0 ads".
* **Opinion in the Support text** was reduced to neutral wording (it used to call other tracking sites a "bloated, ad-filled mess").
* **Business details:** the legal pages name the service, "CuriosityLabs", and a contact route (the CuriosityLabs feedback site, https://feedbackcuriositylabs.vercel.app/) with a grievance contact. **Missing and recommended: registered/legal entity name (or "sole proprietor"), a postal address, a public email address.** Add them in `tools/make-legal.py` (the `BIZ` block) and run it. Some laws and payment/app-store rules expect them.

## 5. Accessibility

Automated checks (axe-core, WCAG 2.0/2.1/2.2 A and AA rules plus best practices) pass with **zero violations** on all eight pages, in dark and light themes, at phone and desktop sizes. A separate contrast checker (it handles the carbon-fibre and gradient backgrounds that axe cannot judge) also passes. Fixed along the way: a text colour that was only 2.5:1 contrast, white text on yellow buttons, courier colours as text on the light theme, missing skip link and landmarks, keyboard focus in the language menu and scanner, scrollable tables not reachable by keyboard, and moving content that could not be paused.

* **Alt text:** the site has no photographs. Logos are inline SVG with the accessible name "OneParcel"; decorative graphics are hidden from screen readers; the camera preview and the UPI QR code have text labels.
* **Keyboard:** every control is reachable and visible when focused; Escape closes menus and the scanner and returns focus; the language menu works with arrow keys; the consent banner never traps focus.
* **Forms:** every field has a visible label, the consent box is required and explained, errors are announced.
* **Limits:** automated tools find only part of the problems. **Test once by hand with a screen reader** (VoiceOver on iPhone, TalkBack on Android, or NVDA on Windows) and by zooming to 200%.

## 6. Copyright, trademarks and licences

* **Images:** the site contains no stock photos or copied images. The logo and icons were drawn for this project.
* **Fonts:** Syne, DM Sans, DM Mono and Noto Sans, under the SIL Open Font License, which allows self-hosting. Licences are in `fonts/LICENSES.txt`.
* **jsQR** (barcode fallback): Apache License 2.0; licence kept in `js/vendor/jsQR.LICENSE`.
* **Courier names:** used only to say which courier a link opens ("nominative use"), with no courier logos, and with a clear "not affiliated" statement in the footer and Terms. Do not add courier logos without permission.
* **The racing look:** the design is inspired by motorsport graphics but uses no Formula 1 logo, name, font or marks. Keep it that way, and avoid the words "F1" or "Formula 1" on the site.
* **Your own marks:** "OneParcel" and the OP logo are not registered. Search the trademark registry for conflicts before investing in the brand. The OP logo is an original design; if you ever worry about similarity to another mark, a trademark lawyer can check.

## 7. Things only you can decide or confirm (action list)

1. [ ] Confirm India is the right governing law and that you operate as an individual (or name the legal entity).
2. [ ] Add a public email address and postal address if you have them (`BIZ` in `tools/make-legal.py`).
3. [ ] Confirm you can keep the promises written in the policies: acknowledge messages in 3 working days and resolve in 30; answer refund requests in 7 days and pay within 7 working days; delete form messages within about 12 months. Change the numbers if not.
4. [ ] Accept the data processing terms of Vercel. The feedback site is separate: give it its own privacy notice and check it follows the DPDP Act.
5. [ ] After deploying: confirm there are no cookies (see section 1) and that the analytics script does not load until "Allow analytics" is pressed.
6. [ ] Talk to an accountant about tax on support payments, and to your bank about using a personal UPI ID for this.
8. [ ] Plan Hindi and Bengali versions of the legal pages (needed under India's new law from May 2027).
9. [ ] Test by hand with a screen reader.
10. [ ] Have a lawyer read the four policies once.
11. [ ] Re-read the policies whenever you add accounts, ads, new analytics, payments or any new data collection. **The pages must always match what the site really does.**

## 8. What could not be verified here

* I could not browse your live site or Vercel account, so cookies set by the host, Vercel's current retention settings and your analytics settings are unchecked.
* I could not confirm current NPCI rules on personal UPI IDs.
* Legal text is general-purpose and not tailored by a lawyer; it cannot cover every country.


## DPDP Act, 2023 (India): what was updated, and what a lawyer should still check

Updated on 4 December 2026 (privacy page, cookie card, `tools/make-legal.py`).

* **Timeline (checked 4 Dec 2026):** the DPDP Rules, 2025 were notified on 13 November 2025. Rules on the Data Protection Board took effect at once; Rule 4 (Consent Managers) applies from 13 November 2026; the main Data Fiduciary duties (notice, consent, security, breach, rights, children) apply from **13 May 2027**. The government has talked about shortening this, but no amendment had been notified as of the latest sources. Re-check before relying on it.
* **Notice (Rule 3):** the privacy page has a stand-alone notice (section "Notice under India's DPDP Act") with an itemised table: data, specific purpose, how to withdraw and use rights, how to complain to the Board. It is also given in Hindi and Bengali.
* **Consent:** the analytics card and the form tick box are separate, specific and clear-affirmative; "No thanks" has equal weight; withdrawal is one click in the footer ("Privacy settings"); the saved record has the notice version.
* **Rights:** information (s.11), correction/erasure (s.12), grievance redressal (s.13, answered within 90 days at most), nomination (s.14), withdrawal of consent (s.6), and the user's duties (s.15).
* **Children (s.9):** the form asks for confirmation of 18+ or parental agreement. No tracking, behavioural monitoring or targeted ads.
* **Breach:** the policy promises to inform the Board and affected people. Have a short written breach plan ready (what to do, who to tell, within what time).
* **Open points for a lawyer:** (1) the feedback site is outside this repo: make sure it has its own DPDP notice, consent and 18+ handling; (2) whether the stated 90 days and our 30-day aim match your intent; (3) which person is named as the point of contact (Rule 9 asks for contact details of a person who can answer questions; the page names the CuriosityLabs team through the form, so consider adding a named person and an email); (4) the sentence "OneParcel already follows them" is a promise: keep it true; (5) data processors (Vercel) should be bound by contract (s.8(2)); keep their terms on file; (6) Data Protection Board complaint route: add its official address once you have confirmed it.
