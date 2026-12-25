# Atomic Words site v2 (prototype)

A second landing page for Atomic Words, kept separate from the live site
([B0071/atomic-words-site](https://github.com/B0071/atomic-words-site)).
Three pages: Home, Features and Download. Plain HTML and CSS built with Vite, no framework.

The structure follows the pattern of a mature productivity-app site (a centred hero with the app on a laptop
and a phone, a platform strip, alternating feature blocks, a tabbed big-screen showcase, a card grid, a dark
closing call to action, and separate Features and Download pages). All copy, colours, icons and images are
Atomic Words' own.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173/atomic-words-site-v2/
npm run build      # into dist/
npm run deploy     # build, then publish dist/ to the gh-pages branch
```

## Where things come from

- `public/screens/`: real Mini App screens, taken from the app's local preview (`npm run preview` in
  B0071/atomic-words) with its sample words, in the light theme. Phone: 390×844 at 2×. Laptop: 1280×800 at 2×.
  They show the current dev build, so some features in them are not released to everyone yet.
- `public/logo.svg`: the brick mark from `assets/logo/logo.svg` in the app repo.
- `public/fonts/inter-latin.woff2`: Inter (SIL Open Font License), the same file the Tips pictures use.
- `public/qr/`: QR codes for the bot and the Mini App, drawn by `npm run qr`.
- Icons are simple line drawings made for this page.

## Mascot

No mascot art is used anywhere. Toby will only appear once the owner's own 16-pose sheet is added.

## Guides

Articles live in `content/guides/<lang>/<slug>.md` (header: title, seo, description, date, order, cover, related; then Markdown; a `## FAQ` section with `### question` items becomes the FAQ and its FAQPage data).
`npm run build` turns them into `guides/` (hub + one page per guide), `public/sitemap.xml` and `public/llms.txt`. These are generated, not committed.
`npm run covers` redraws the cover pictures, the share images in `public/og/` and `public/icon-512.png`; run it after adding a guide.
Uzbek and Russian: add `content/guides/uz/<same-slug>.md` (or `ru`) and add that language's UI words in `scripts/guides.mjs`. Pages appear under `/uz/guides/`, with hreflang links between the versions and in the sitemap.

## SEO

Every page gets its header, footer, canonical URL, hreflang, Open Graph and Twitter tags at build time (`vite.config.js`, `src/site.js`), so crawlers see them without script.
Structured data: SoftwareApplication + WebSite on home, BreadcrumbList on every inner page, CollectionPage on the hub, Article + FAQPage on each guide.
`robots.txt` only counts at the root of a domain, so it takes effect once the site has its own domain; until then submit `sitemap.xml` in Google Search Console. Change `SITE_URL` in `src/site.js` when the site moves.
