# Fonts

The site self-hosts subsets of Syne, DM Sans, DM Mono (Latin only) and Noto Sans Devanagari / Bengali (only the characters used
in the Hindi and Bengali text). Nothing is loaded from Google. Source fonts: the `@fontsource` npm packages (SIL Open Font License,
notices in `fonts/LICENSES.txt`).

- Latin fonts: `pyftsubset <font>.woff2 --unicodes="U+0020-007E,U+00A0,..." --flavor=woff2` (the character list is in `css/fonts.css`).
- Hindi / Bengali: list the characters used in `js/i18n.js` (non-ASCII characters of the `hi` and `bn` blocks), then subset the variable
  Noto fonts with `fonttools varLib.instancer` (weights 400 to 700) and `pyftsubset` with `--layout-features='*'`.
  Re-do this whenever you add Hindi or Bengali text with characters not used before. A missing character just falls back to the
  phone's own font; it never breaks anything.
- The legal pages are English only, so they need no extra characters.
