# AB InnoVera — Website Upload Package

A fresh, responsive static website starter for **AB InnoVera**, built with plain HTML, CSS and JavaScript for GitHub Pages.

## Included

- `index.html` — complete single-page website and all main sections
- `style.css` — responsive desktop/mobile styling and InnoVera visual theme
- `script.js` — sequential intro scenes, skip/replay controls and mobile navigation
- `assets/images/` — approved InnoVera emblem, favicon and awakening poster
- `assets/scenes/` — Scene-1 through Scene-4 as animated GIF references and MP4 files used by the website

## Opening sequence

1. **Scene-1 — Logo Awakening:** the AB InnoVera name grows into view while cosmic particles sparkle.
2. **Scene-2 — Phoenix Transformation:** the phoenix turns and recedes into the distance.
3. **Scene-3 — Emblem Formation:** the phoenix joins Afki and Bari; the circular logo illuminates.
4. **Scene-4 — Entering Digital World:** the camera travels through the portal into the InnoVera digital universe.
5. The Home page appears.

Each MP4 plays once, in order. Visitors can skip the intro or replay it from the Home page. The intro is silent by default.

## Publish on GitHub Pages

1. Download and unzip this folder.
2. Open your GitHub repository.
3. Upload the **contents** of this folder to the repository root (not the outer folder itself).
4. Keep the `assets` folder and its subfolders in the same structure.
5. Commit the files to the branch configured for GitHub Pages.
6. Open the Pages URL and allow a short time for deployment.

## Configure WhatsApp

Open `script.js` and find:

```js
const WHATSAPP_NUMBER = '';
```

Replace the empty string with the real number in international format, digits only (example format: `923001234567`). Do not include `+`, spaces or dashes. Until configured, the contact link scrolls to the Contact section rather than using an invented number.

## Current scope

- This is a static front-end website; no database, payment checkout, course enrollment backend or blog CMS is connected yet.
- Digital Store cards are placeholders until product/Shopify links are supplied.
- Competition and course cards are ready for real details and registration links to be added.
- The four original GIFs are retained in `assets/scenes/` as references. The website uses MP4 copies for reliable one-time sequential playback.
- Google Fonts are optional; the site has system fallbacks if the font service is unavailable.
