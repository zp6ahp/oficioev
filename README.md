# Oficio EV — multilingual one-page business site

[Live demo](https://oficioev.com) · [CI](https://github.com/zp6ahp/oficioev/actions/workflows/check.yml)

![Oficio EV screenshot](assets/screenshot.png)

A fast, dependency-free business site for a service professional: one landing page, FAQ,
terms and a direct contact path. It ships as plain static files and can be cloned for a
real client in minutes.

**No framework. No runtime dependencies. No build step required.**

---

## Why this project is interesting

Most “business card” sites look the same and rot quickly. This one is built around a few
deliberate constraints:

- **One page, one job** — explain the offer, show proof, start a conversation.
- **Five languages from one source** — ES · EN · PT · RU · DE, with a consistency gate.
- **Four themes × two modes** — blue, green, clay and mono; light and dark.
- **No runtime stack** — plain HTML, CSS and ES modules. Nothing to patch at 2 a.m.
- **Generated controls, not copy-paste** — theme/language UI is built from config.
- **Local assets only** — no external fonts, no third-party scripts, no tracking.

It is intentionally small: the whole point is to make a client site that opens instantly,
works on a cheap phone and can be maintained by one person.

---

## Highlights

### Interface

- Responsive layout down to **320 px**.
- Sticky header, mobile menu, scroll reveal.
- Four colour themes and day/night modes, with the choice saved in `localStorage`.
- URL parameters for demos: `?lang=ru&theme=clay&mode=dark`.
- Swipeable reviews carousel with arrows, keyboard and touch support.
- FAQ with native `<details>` accordions and local QR codes.
- WhatsApp, Telegram and Instagram contact rows with QR shortcuts.

### Content and SEO

- One-page sales copy plus separate FAQ and terms pages.
- Canonical URL, Open Graph, Twitter Card and JSON-LD `ProfessionalService`.
- `robots.txt`, `sitemap.xml`, `404.html`, clean redirect rules.
- Per-language `<html lang>`, translated meta title/description.
- “Open for new projects” status, price note and service cards.

### Quality gate

`npm test` checks the things that usually drift in multilingual static sites:

```text
✔ 5 locales × 224 keys
✔ 211 keys used in markup, all present
✔ 4 themes × 2 modes, all colour blocks found
```

It catches:

- a locale missing from `config.js`;
- dictionaries with different key sets;
- keys used in HTML but missing from a dictionary;
- unused dictionary keys;
- theme labels missing in any language;
- a theme without light/dark CSS blocks;
- hardcoded `<option>` or theme swatches that should be generated;
- invalid boot theme/mode in `<html>`.

Run it with:

```bash
npm ci
npm test
```

`npm test` = consistency check + ESLint + Prettier check.

---

## Stack

| Layer     | Choice                                              |
| --------- | --------------------------------------------------- |
| Markup    | semantic HTML                                       |
| Styling   | one CSS file, variables, `data-theme` / `data-mode` |
| Behaviour | native ES modules                                   |
| i18n      | five JS dictionaries + `data-i18n` attributes       |
| Tooling   | Node 22, ESLint, Prettier                           |
| Hosting   | Cloudflare Workers assets, Pages or GitHub Pages    |

No bundler, no framework, no server runtime, no database.

---

## Run locally

```bash
npm ci        # dev tooling only
npm test      # consistency + lint + format
npm run serve # http://localhost:8080
```

ES modules require HTTP; opening `index.html` via `file://` will not load the app.

---

## Project structure

```text
.
├── index.html              # landing page
├── faq.html                # FAQ
├── condiciones.html        # terms
├── styles.css              # themes, modes, layout
├── js/
│   ├── main.js             # composition only
│   ├── config.js           # themes, languages, defaults
│   ├── i18n.js             # detection, switching, meta updates
│   ├── theme.js            # theme radios, day/night, persistence
│   ├── params.js           # ?lang / ?theme / ?mode
│   ├── reviews.js          # swipeable reviews
│   ├── qr.js               # local QR dialog
│   └── locales/            # es · en · pt · ru · de
├── scripts/check.mjs       # consistency gate
├── scripts/build.mjs       # copies deployable files into dist/
├── assets/                 # OG image, screenshot
└── _headers                # security headers for Cloudflare Pages
```

---

## Customize for a client

The site is designed to be cloned. In most cases, six edits are enough:

1. **Brand and name** — header, hero, footer, JSON-LD.
2. **Title and description** — `<title>`, meta description, OG tags.
3. **Three services and prices** — section `#servicios` and the price note.
4. **About block** — section `#sobre`.
5. **Contacts** — WhatsApp, Telegram, Instagram, email.
6. **Accent colour** — the theme variables in `styles.css`.

Then run:

```bash
npm test
npm run build
```

`npm run build` only copies the files that should ship into `dist/`; it is not a compiler.

---

## Deploy

### Cloudflare Workers static assets

```bash
npm run build
npx wrangler deploy ./dist --name oficioev --compatibility-date 2026-12-08
```

### Cloudflare Pages

```bash
npm run build
npx wrangler pages deploy dist --project-name YOUR_PROJECT --branch main
```

### GitHub Pages

1. Push the repository.
2. Settings → Pages → deploy from `main`, folder `/(root)`.
3. Keep `.nojekyll` so files starting with `_` are served.

No environment variables are required.

---

## Security and privacy

- No third-party analytics, trackers or external fonts.
- No cookies; preferences live in `localStorage`.
- No third-party scripts; the only inline bootstrap sets theme/language defaults before paint.
- The main behaviour is loaded as native ES modules; no inline event handlers.
- `_headers` adds `nosniff`, referrer policy, permissions policy and frame protection.
- QR codes are generated locally; URLs are not sent to a QR service.

The site is a demo/template: before using it for a client, replace sample reviews,
prices and contact details with real ones.

---

## Limitations

- This is not a CMS: content lives in HTML and locale files.
- Reviews are sample content until real testimonials exist.
- Multilingual SEO uses one page with JS switching; true per-language URLs would need
  `/en/`, `/ru/` folders and `hreflang`.
- No form backend: WhatsApp, Telegram and `mailto` are the conversion path.
- Strict CSP needs the small theme/language bootstrap extracted to an external file first.

---

## License

Copyright (c) 2026 Evgenii. **All rights reserved.**

Source is published for demonstration and portfolio review. It may be read and
reviewed, but not reused, redistributed or resold without written permission.
See [LICENSE](LICENSE).
