# Chart

## Product
GeoHist Trivia: a landing site for an Android history-and-geography trivia game, plus a small hub (/apps/).

## Platforms and stack
- Web only: static HTML, CSS and vanilla JS on GitHub Pages. No build step and no framework.
- i18n: 20 languages, with English in the HTML and 19 JSON dictionaries in `js/i18n/`. The key surface is gated by `scripts/i18n-keycheck.mjs`.
- Validation: `npm run validate`.

## Top tasks
1. Home (/): understand the game and tap "Get it on Google Play".
2. Contact (/geohist/contact.html): send a message or a data-deletion request.

## Brand
- Antique, dark-only theme: a parchment-and-map texture, a serif display face, gold accent (#d9a951 family) and teal tagline.
- The app icon is navy and gold.
- The site follows the icon, not the in-app UI.

## Accepted
- **Dark-only theme.** This is the brand. There is no light palette, and the light-mode screenshots are identical by design.
- **The site is gold and teal, while the in-app UI is violet.** The site follows the app icon and brand. The in-game violet shows only inside the screenshots. Accepted on 2026-12-01.
- **Gold glow on the Play badge hover (`.badge-cta`).** This is the one primary action, so it is the only glow kept.
- **Blur on the sticky header and on the lightbox backdrop.** These are bars or overlays over scrolling content; content surfaces carry no blur.

## Visits
Visit reports are kept in `.unslop-anything/visits/`.
