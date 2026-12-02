# Klytos Constructions website

Marketing site for Klytos Constructions ("Engineering Your Dream Home"). It's a multi-project portfolio built with React 18, TypeScript, Vite and Tailwind CSS 4, and every route is pre-rendered to static HTML with `vite-react-ssg`.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173 (generates image variants first; ~90 s the very first time)
npm run build      # static site in dist/ (+ sitemap.xml, robots.txt)
npm run preview    # serve dist/ locally
npm run check      # TypeScript (strict) + ESLint
npm run format     # Prettier
```

Node 20 or newer is required. Copy `.env.example` to `.env.local` and fill in the values you have (see the environment variables table below).

## Where things live

```
src/
  data/projects.json      ← ALL project content (single source of truth)
  data/projects.ts        ← typed accessors; "confirm" values are hidden automatically
  config/site.ts          ← site URL, hero headline, numbers band, Instagram tiles, map provider, feature flags
  config/content.ts       ← marketing copy: trust points, philosophy, partner page steps
  pages/                  ← one file per route
  components/
    layout/               ← Header (mega-menu), MobileMenu, Footer, Seo, Layout
    project/              ← project page sections (hero, facts, floor plans, specs, gallery…)
    map/                  ← Leaflet maps (lazy) + Google Embed switch
    media/                ← Img (responsive <picture>), Lightbox, BrochureViewer
    forms/                ← LeadForm (Web3Forms → WhatsApp fallback), EnquirySection
  routes.tsx              ← route table (project pages come from projects.json)
public/
  projects/<slug>/        ← original project images (source for the image pipeline)
  brochures/              ← PDFs
  instagram/              ← square images for the Instagram strip
scripts/
  build-assets.mjs        ← sharp: AVIF/WebP/JPEG variants → public/img + src/data/assets-manifest.json
  postbuild.mjs           ← sitemap.xml, robots.txt, preload/charset tidy-up
asset-kit/                ← the original hand-off kit (projects.json, prompt); images/PDFs not in git
```

## Common changes

### Add a new project
1. Put its images in `public/projects/<slug>/` (e.g. `elevation.jpg`, `floor-plans.jpg`, `interior.jpg`). The slug follows `name-location`, e.g. `lotus-nagole`.
2. Put its brochure in `public/brochures/`.
3. Add one entry to the `projects` array in `src/data/projects.json`. Copy an existing entry and edit it. Things to know:
   - `amenities`, `specifications` and `locationHighlights` can be an inline list **or** the name of a list in `lists` (to share between projects).
   - Any value containing the word `confirm` is treated as unknown and not shown.
   - `coordinates.approximate: true` still shows the pin, but logs a warning in development.
   - Optional: `images.heroPosition` (CSS object-position, e.g. `"50% 30%"`) controls how the hero image is cropped.
   - Optional: `constructionProgress`, an array of `{ "date": "2026-11", "title": "...", "text": "...", "images": ["/projects/<slug>/progress-1.jpg"] }`. It's shown only for current projects.
4. Run `npm run dev`. The page appears at `/projects/<status>/<slug>`, in the mega-menu, footer, portfolio grid, map and sitemap automatically.

An **upcoming** project can go in either `projects` (with `"status": "upcoming"`) or the `upcoming` array. Entries whose `name` is still `"confirm"` only drive the "register interest" teaser.

### Change a project's status
Change `"status"` to `"current"`, `"completed"` or `"upcoming"`. The URL changes with it (`/projects/completed/<slug>`), so if the old URL was already shared, add a redirect in `vercel.json`:

```json
"redirects": [{ "source": "/projects/current/urban-edge-alkapuri", "destination": "/projects/completed/urban-edge-alkapuri", "permanent": true }]
```

The hero's call-to-action button, gallery labels and enquiry form wording follow the status automatically.

### Swap images
Replace the file in `public/projects/<slug>/` **keeping the same file name** (or update the path in `projects.json`). The next `npm run dev` / `npm run build` regenerates the responsive variants. White borders are trimmed automatically, and floor plans are never cropped.

### Other everyday edits
| What | Where |
|---|---|
| Hero headline / sub-line | `src/config/site.ts` → `hero` |
| Numbers band (homes delivered, years) | `src/config/site.ts` → `stats` (null hides an item) |
| Instagram tiles | add files to `public/instagram/`, list them in `instagramTiles` |
| Trust strip, philosophy, partner steps | `src/config/content.ts` |
| Office map pin | `src/config/site.ts` → `OFFICE_PIN_PROJECT_SLUG` (temporary; see below) |
| Brochure lead-capture popup | `src/config/site.ts` → `features.brochureLeadCapture` |
| Colours, fonts, type scale | `src/styles/index.css` → `@theme` |
| Map tiles / Google Maps | `src/config/site.ts` → `MAP_TILES`, `MAP_PROVIDER` |

## Deploying (GitHub → Vercel)

1. Create an empty GitHub repo, then:
   ```bash
   git remote add origin https://github.com/<you>/klytos-website.git
   git push -u origin main
   ```
2. In Vercel: **Add New → Project → Import** the repo. Vercel detects Vite. Use these settings:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
3. **Environment variables** (Project → Settings → Environment Variables):

   | Name | Value |
   |---|---|
   | `VITE_SITE_URL` | `https://www.yourdomain.com` (no trailing slash): used for canonical URLs, OG images, sitemap |
   | `VITE_WEB3FORMS_KEY` | access key from https://web3forms.com (free; sends form submissions to your email). Without it, forms open WhatsApp instead. |
   | `VITE_GOOGLE_MAPS_EMBED_KEY` | optional; only if `MAP_PROVIDER = 'google'` |

   Re-deploy after changing them (they are baked in at build time).
4. **Analytics:** Project → Analytics → Enable (Vercel Web Analytics; cookieless).
5. **Custom domain:** Project → Settings → Domains → add `yourdomain.com` and `www.yourdomain.com`, then set the DNS records Vercel shows (an `A` record to `76.76.21.21` for the apex domain and a `CNAME` to `cname.vercel-dns.com` for `www`). Make `VITE_SITE_URL` match the primary domain and redeploy.
6. After the first deploy, submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

`vercel.json` turns on clean URLs (`/about` serves `about.html`), long-term caching for hashed assets and images, and Vercel serves `404.html` for unknown paths.

## Content still to confirm (`grep -n confirm src/data/projects.json`)
- Exact map pins for **Urban Edge** and **Park View** (currently approximate)
- Company email, and which number takes WhatsApp (currently +91 89787 97750)
- Floors / total flats for Tulips and Park View
- Possession date, construction progress and RERA status for Urban Edge
- Completion years; real photos of completed buildings (brochure images are renders)
- Exact office map pin (Tulips is used as a stand-in)
