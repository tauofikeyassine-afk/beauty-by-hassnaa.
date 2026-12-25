# Beauty by Hassnaa

## Run
    npm install
    npm run dev       # local development
    npm run build     # production build in dist/
    npm run preview

## Deploy
Upload `dist/` to Netlify, Vercel or any static host. SPA routing is set up for Netlify (`public/_redirects`)
and Vercel (`vercel.json`). On other hosts, send unknown paths to `index.html`.

## Before going live
- Set your domain in `index.html`: make `og:image` a full URL (https://yourdomain/media/brand/og.jpg) and add `og:url`
  and a canonical link. Social previews need the absolute address. Page titles are set in the browser, so link
  previews of inner pages show the home page text.
- Check the map pin and the "Get directions" button.
- Send yourself a test booking on a phone.
- Have a native speaker read the Arabic and Darija texts (`src/i18n/dict.js`, columns 3 and 4).
- `public/media/promo/` (facial and red pedicure, used only on the Offers page) look digitally generated or retouched.
  Replace them if they are not photos of your salon's work, and ask clients' permission for faces and hands shown.

## Change photos, videos, prices, texts
- Photos: add `name.webp` (about 1125px wide) and `name-s.webp` (640px) to `public/media/<folder>/`,
  then list it in `src/data/media.js`. To replace a photo, keep the same file names.
- Lashes photo (missing): add `public/media/services/lashes.webp` and `lashes-s.webp`,
  then set `img: 'services/lashes'` in `src/data/services.js`.
- Videos: add an MP4 and `name-poster.webp` to `public/media/videos/`, then list it in `src/data/media.js`.
- Prices: `src/data/services.js` (`price: null` shows "price on request"). When the offer ends, change the
  prices and the offer texts.
- Texts: `src/i18n/dict.js`, one line per text: [French, English, Arabic, Darija].
- WhatsApp, Instagram, coordinates: `src/data/site.js`.
