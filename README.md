# The Daily Grind: website

Website for **The Daily Grind**, an independent coffee shop in Manchester.

It is a static site of plain HTML, CSS and a small amount of JavaScript. There's no build step and no framework, so it loads fast and you can host it anywhere: Netlify, Cloudflare Pages, GitHub Pages or any web host.

## Live site (GitHub Pages)

**https://drmatt.github.io/coffee-shop-tdg/**

GitHub Pages serves the site straight from the `ccr-8607172d-8bg89a` branch (repository root). Every push to that branch redeploys it within a minute or two. A `.nojekyll` file tells GitHub to serve the files as they are.

To turn it on (one time only): **Settings → Pages → Build and deployment → Source: "Deploy from a branch" → Branch: `ccr-8607172d-8bg89a`, folder `/ (root)` → Save.**

### Moving to your own domain later
1. Add the domain under Settings → Pages → Custom domain and follow GitHub's DNS instructions.
2. Search and replace `https://drmatt.github.io/coffee-shop-tdg/` with your domain everywhere (`index.html`, `robots.txt`, `sitemap.xml`).
3. In `404.html`, change the `/coffee-shop-tdg/` paths to `/`.

Note: search engines only read `robots.txt` at the root of a domain, so it only takes effect once you're on your own domain. Until then, submit `sitemap.xml` directly in Google Search Console.

## 🎄 Christmas theme ("Merry Grindmas")

The site currently has a festive theme promoting **free syrup in any drink**. It includes a red, green and gold palette, snowfall with an on/off button, fairy lights, a Santa hat on the logo, a wreath and holly on the grinder, a promo bar and a promo section.

**To switch it off after Christmas**, in `index.html`:
1. Delete the two lines under `<!-- CHRISTMAS: festive theme -->` in the `<head>` (they load `christmas.css` and `christmas.js`).
2. Delete everything between each `<!-- CHRISTMAS ... -->` and `<!-- /CHRISTMAS -->` pair (promo bar, promo section, wreath, holly).
3. Put back the normal syrup price (the original line is in the comment above it) and the sticker text (`GROUND FRESH • MANCHESTER • DAILY •` with ☕, without `textLength`).
4. Remove `makesOffer` from the JSON-LD, the free-syrup sentence from the two meta descriptions, the "Free syrups" / "Merry Grindmas" ticker words, and set `theme-color` back to `#ff6b35`.

Or just ask Claude to "remove the Christmas theme".

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## What's inside

| File | Purpose |
| --- | --- |
| `index.html` | The whole site: hero, menu, beans, FAQs, visit/contact |
| `404.html` | Friendly "page not found" page |
| `assets/css/styles.css` | All styling (palette and sizes live in `:root` at the top) |
| `assets/js/main.js` | Mobile nav, "Open now / Closed" badge, pause button for the scrolling banner |
| `assets/fonts/` | Self-hosted Bricolage Grotesque variable font (SIL OFL licence) |
| `assets/img/` | Favicon, app icons and the social share image (`og-image.png`) |
| `robots.txt`, `sitemap.xml`, `site.webmanifest` | Files for search engines and "add to home screen" |

## ⚠️ Before going live: replace the placeholder details

The business details below are **placeholders**. Search and replace them everywhere they appear: `index.html` (the visible text **and** the JSON-LD block in `<head>`), `robots.txt`, `sitemap.xml` and `assets/js/main.js`.

| Placeholder | Where |
| --- | --- |
| Site URL, currently `https://drmatt.github.io/coffee-shop-tdg/` (see "Moving to your own domain" above) | canonical, Open Graph, JSON-LD, robots, sitemap |
| Address `1 Grind Lane, Northern Quarter, Manchester M4 1AA` | Visit section, footer, JSON-LD |
| Map coordinates `53.4839, -2.2367` | `geo` meta tags and JSON-LD |
| Phone `0161 496 0123` (an Ofcom fictional number) | FAQ, contact card, JSON-LD |
| Email `hello@thedailygrindmanchester.co.uk` | contact card, JSON-LD |
| Instagram `@thedailygrindmcr` | contact card (also add the real profile URL to JSON-LD as `"sameAs"`) |
| Opening hours | hours table, JSON-LD **and** the `HOURS` array in `main.js` |
| Menu items and prices | menu section |
| Claims (dog friendly, Wi-Fi, step-free access, accessible toilet, reusable-cup discount, plant milks) | FAQ section, JSON-LD `FAQPage` and `amenityFeature` |
| Copy about beans and roasters | "Our beans" section |

## SEO checklist

Already done:
- Keyword-focused `<title>`, meta description, a single descriptive `<h1>` and a logical heading order
- `CafeOrCoffeeShop` structured data (address, geo, opening hours, amenities, menu link) plus `WebSite` and `FAQPage`
- Open Graph and Twitter tags with a 1200×630 share image
- Canonical URL, `robots.txt`, `sitemap.xml`, `lang="en-GB"`, local geo meta tags
- Fast pages: no frameworks, one preloaded self-hosted font, inline SVG artwork, no third-party scripts

To do after launch:
1. Claim and complete a **Google Business Profile** with exactly the same name, address and phone (NAP) as the website. This matters more than anything else for "coffee shop Manchester" searches.
2. Submit the sitemap in **Google Search Console** and **Bing Webmaster Tools**.
3. Test the structured data with Google's [Rich Results Test](https://search.google.com/test/rich-results).
4. Add real photos of the shop and drinks (WebP/AVIF, with descriptive `alt` text) and update `og-image.png`.
5. List the shop on Tripadvisor, Yelp, Apple Maps and local Manchester guides with the same NAP details.
6. Update `<lastmod>` in `sitemap.xml` whenever the content changes.

## Accessibility

The site targets **WCAG 2.2 AA** and passes an automated axe-core audit with no violations.
- Skip link, landmark regions, labelled navigation and a meaningful heading structure
- All text meets AA contrast (dark ink on bright colours, cream on dark)
- Clear `:focus-visible` outlines and touch targets of at least 44px
- The scrolling banner has a pause button, and all animation stops when someone has "reduce motion" turned on
- Works without JavaScript: the menu, FAQs (native `<details>`) and navigation still function
- Supports Windows High Contrast (forced colours) and has a print stylesheet

Automated tools only catch some problems, so please also test with a screen reader (VoiceOver or NVDA) and with the keyboard alone.
