# VeloSip prototype site

## Run it
From the project folder:

    python3 -m http.server 8000

Then open http://localhost:8000

## Edit it
- `content.js`: all text, flavours, WhatsApp number and social links.
- `styles.css`: colours (CSS variables at the top) and each flavour's colour set.
- Logo: `assets/logo.png` is the full logo in the footer. The header and the sachet use a text wordmark.
- Ordering: `ORDER.number` is the WhatsApp number (country code, digits only). To switch to on-site buying
  later, set `mode: "website"` and `url`, and change the button labels.
- A new flavour also needs a `[data-flavour="id"]` colour set in `styles.css`, fruit images in
  `assets/fruits/` and a card, chip and progress bar in `index.html`.

`index.html` holds a copy of the text and the WhatsApp links that shows if scripts fail. If you change
wording or the number in `content.js`, update that copy too.

## Files
- `js/site.js`: text, WhatsApp links, menu.
- `js/hero.js`: flavour slides, fruit layers, splash.
- `assets/fruits/`: PNG originals and the WebP copies the site uses.

## Needs internet
The three fonts load from Google Fonts. Without them the site still shows, with a fallback font.

## Before publishing
Test on a real Android phone.
