# Grace Facial Center website

Static Astro site: the "Magazine Collage" hero with the pink "Poster Spreads" body.
It ships no JavaScript framework. The only client-side JS is a few small inline scripts in `BaseLayout.astro`: the hero entrance and an IntersectionObserver that reveals each section once as it scrolls in. Scroll reveals, hover effects and the hero parallax are styled in `src/styles/motion.css`. If JS fails, all content still shows, and `prefers-reduced-motion` turns the motion off.

## Edit content

| What | Where |
|---|---|
| Prices, piercing list, featured offer, service menu | `src/data/services.json` |
| Phone, address, Maps link, hours, email, socials | `src/data/clinic.json` |
| Photos | `src/assets/images/` (Astro turns them into resized WebP at build time) |
| Facebook share image (1200×630) | `public/og-image.jpg` (its source layout is `og/og-card.html`) |

The schema.org `BeautySalon` data (address, hours, phone and the price list) is built from the same two JSON files, so search results stay in step with the page.

To give a service in `services.json` an image, put the file in `src/assets/images/` and reference it by file name, as `"image": "carbon-doll-offer.png"` does.

## Components

`src/pages/index.astro` assembles the following components:

`Header` · `Hero` · `Services` (price tags + full menu) · `AboutGrace` · `Schedule` (with branches) · `Gallery` · `Contact` · `Footer`

Shared tokens and styles live in `src/styles/base.css`. Each component carries its own section styles, and the entrance animation lives in `src/layouts/BaseLayout.astro`.

## Run locally

Requires Node 22.12 or newer.

```sh
npm install
npm run dev       # http://localhost:4321, live reload
npm run build     # outputs the static site to dist/
npm run preview   # serves dist/ to check the production build
```

## Deploy

**Set the real domain first.** Open Graph images and schema.org need absolute URLs. Netlify and Vercel fill this in automatically. Anywhere else, set the `SITE_URL` environment variable (e.g. `https://www.gracefacialcenter.com`) or edit the fallback in `astro.config.mjs`.

- **Netlify:** New site → import the repo. Build command `npm run build`, publish directory `dist`. Or run `npm run build` and drag `dist/` onto app.netlify.com/drop. With drag-and-drop, set `SITE_URL` before building.
- **Vercel:** import the repo with the Astro preset.
- **Cloudflare Pages:** build `npm run build`, output `dist`, and add a `SITE_URL` variable.
- **Any web host:** upload the contents of `dist/`.

After it goes live, paste the URL into Facebook's Sharing Debugger (developers.facebook.com/tools/debug) and click "Scrape Again" so Facebook picks up the preview image.
