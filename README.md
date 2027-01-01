# VeloSip prototype site

## Run it
    cd velosip-site
    python3 -m http.server 8000
Then open http://localhost:8000

## Edit it
- `content.js`: all text, flavours, order settings and social links.
- `styles.css`: colours (CSS variables at the top) and each flavour's colour set.
- Logo: put the file at `assets/logo.png`, then set `logo: "assets/logo.png"` in `content.js`.
- Ordering: set `ORDER.number` (country code, digits only). To switch to on-site buying later, set `mode: "website"`, `url` and `label`.
- A new flavour also needs a `[data-flavour="id"]` colour set in `styles.css`.

`index.html` holds a copy of the text that shows only if scripts fail. If you change wording or add
flavours in `content.js`, update that copy too.

## Needs internet
GSAP and the two fonts load from public CDNs. Without them the site still shows, with a fallback font
and no GSAP animations.

## Before publishing
Fill the placeholders, and test on a real Android phone.
