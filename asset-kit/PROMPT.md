# Master build prompt: Klytos Constructions website

> Paste everything below this line into your AI coding tool (Claude Code, Cursor, Lovable, Bolt, v0 …) from the root of an empty folder that contains the `asset-kit/` folder from this package. First, replace every `[PREFERENCE]` with your choice from section 12 of the blueprint.

---

You are building the marketing website for **Klytos Constructions** ("Engineering Your Dream Home"), a Hyderabad residential builder. The site is modelled on the structure and calm, premium tone of https://www.xenesisliving.com/, but it is a **multi-project portfolio**: projects are grouped as **Current**, **Completed** and **Upcoming**, and every project has its own page.

## 1. Tech stack (use exactly this unless a change is clearly better; explain any change)
- React 18+ with TypeScript (strict), Vite, Tailwind CSS, Lucide React icons, Framer Motion (subtle, only where useful; respect `prefers-reduced-motion`)
- React Router (data in the URL: `/projects/:status/:slug`)
- `react-leaflet` + Leaflet for interactive maps, using OpenStreetMap tiles with attribution. Put the tile URL in one config constant so it can be swapped later.
- `yet-another-react-lightbox` for image galleries and floor plans (zoom plugin on)
- `react-helmet-async` for per-page title/description/OG tags
- Static pre-rendering so every route ships real HTML for SEO: use `vite-react-ssg` (or an equivalent that works with Vite + React Router). If it causes friction, fall back to a plain SPA with a Vercel rewrite and tell me.
- Enquiry form: [PREFERENCE: Web3Forms | Formspree | WhatsApp-only], with a WhatsApp click-to-chat fallback button.
- Deploy target: Vercel. Version control: Git, with a clean initial commit history.

## 2. Content source of truth
- Copy `asset-kit/projects.json` to `src/data/projects.json`, and create typed accessors in `src/data/projects.ts` (Project, ProjectStatus = 'current' | 'completed' | 'upcoming', etc.). **All project content must come from this file**: no hard-coded project text in components. Adding a project in future should only mean adding one JSON entry plus an image folder.
- Fields whose value is `"confirm"` are unknown: do not render them. Render nothing rather than a placeholder, except for `upcoming` entries (see below).
- Where `coordinates.approximate` is true, still show the pin. In development only, log a console warning.
- Copy `asset-kit/images/<slug>/*` to `public/projects/<slug>/` and `asset-kit/brochures/*` to `public/brochures/`.
- Use the company `about` text and `disclaimer` from the JSON. Write any extra marketing copy in a warm, plain, confident voice. Don't copy any sentences from xenesisliving.com.

## 3. Information architecture
Top nav (sticky; turns solid on scroll): **Home · About · Projects ▾ · Partner with us · Contact**, plus a primary "Enquire" button and a phone icon.
- **Projects ▾ = mega-menu** on desktop: three columns (Current / Completed / Upcoming). Each lists its projects as `Name, Location` with a small thumbnail and a status chip. Footer link: "View all projects".
- On mobile: a full-screen menu with an accordion for Projects grouped by status.
- Routes:
  - `/` Home
  - `/about`
  - `/projects` (all, with filter tabs All / Current / Completed / Upcoming, synced to `?status=`)
  - `/projects/current/urban-edge-alkapuri`
  - `/projects/completed/orchid-rk-puram`
  - `/projects/completed/tulips-haripuri`
  - `/projects/completed/parkview-hayathnagar`
  - `/projects/upcoming` (teaser + register-interest form when there are no upcoming projects with data)
  - `/partner-with-us` (landowners / joint development)
  - `/contact`
  - `/privacy-policy`
  - 404
- Slugs follow `name-location`. Breadcrumbs appear on project pages.

## 4. Home page sections (in order)
1. **Hero**: full-bleed image of the current project (Urban Edge elevation), headline [PREFERENCE: e.g. "Homes engineered around you."], sub-line "Independent luxury apartments in Kothapet & Hayathnagar, one flat per floor." CTAs: "Explore Urban Edge" and "View all projects". Scroll cue.
2. **Trust strip**: GHMC-approved projects · 100% Vaastu · One flat per floor · Seismic-resistant RCC. Each gets a Lucide icon.
3. **Now building, featured current project**: split layout with image, key facts (4 BHK · Stilt + 5 · 5 flats · 2,952 sft super built-up), and CTAs "View project" and "Download brochure".
4. **Our philosophy**: three to six principles drawn from the brochure values (Commitment, Trust, Reliability, Quality & Safety, Ventilation, Vaastu), as an icon grid.
5. **Portfolio**: tabbed grid (Current / Completed / Upcoming) of project cards (image, name, location, status chip, BHK).
6. **Portfolio map**: interactive Leaflet map with all project pins, colour-coded by status. Clicking a pin opens a popup with thumbnail, name, status, "View project" and "Directions".
7. **Numbers**: projects delivered, homes delivered, years. Values come from a config object. Hide the band if values are empty.
8. **Founder / leadership note**: [PREFERENCE: include with names & photos | omit for now].
9. **Instagram strip**: link-out tiles to https://www.instagram.com/klytos.constructions/ using static images I will add to `public/instagram/`. No API.
10. **Enquiry CTA band**, then the footer.

## 5. Project page template (`/projects/:status/:slug`)
1. Hero: elevation image, project logo if present, name + tagline, status chip, location, primary CTA (current → "Book a site visit"; completed → "Enquire about resale / similar homes"; upcoming → "Register interest").
2. Quick-facts bar: BHK, floors, total flats, flats per floor, area.
3. Overview: the headline plus 2–3 sentences written from the data.
4. Amenities & features: icon grid (map each phrase to a sensible Lucide icon; generic check icon as fallback).
5. Floor plans: tabs if there are multiple plans. Click opens the zoomable lightbox. The area statement table sits next to the plan.
6. Specifications: two-column accordion (title → text). On desktop, the first four start open.
7. Gallery: masonry/grid with lightbox. Label renders as "Artist's impression" when the project isn't completed.
8. Location: interactive map centred on the project pin, plus the location-highlights list as chips, plus the brochure's location-map image (click to enlarge), plus a "Get directions" button (Google Maps URL from `coordinates`; use `mapLink` if present).
9. Brochure: embedded PDF viewer (see §7) with "Open in new tab" and "Download" buttons.
10. Construction progress (current only, if data exists): timeline of dated updates with photos.
11. Enquiry form, prefilled with the project name.
12. Disclaimer text (small) and prev/next project navigation.

## 6. Images
- Generate responsive AVIF/WebP + JPEG fallbacks at build time (`vite-imagetools` or a `sharp` prebuild script). Use `<picture>` with `srcset`/`sizes`, `loading="lazy"` except the hero, `decoding="async"`, and explicit width/height to prevent layout shift.
- Aspect ratios: hero 16:9 desktop / 4:5 mobile using `object-cover` with a sensible `object-position` per image (configurable in JSON later). Cards are 4:3. Floor plans use `object-contain` on a neutral background and are never cropped.
- Every image gets meaningful alt text built from the project name + image role.

## 7. PDFs
- `BrochureViewer` component: on desktop, embed with `<iframe src="/brochures/x.pdf#view=FitH" title=…>` in a responsive 4:3 frame. On mobile/iOS (where inline PDFs are unreliable), show a cover thumbnail card with "Open brochure" and "Download (size)" buttons instead.
- Always show "Open in new tab" (`target=_blank rel=noopener`) and "Download" (`download` attribute) buttons with file size.
- Optional (behind a flag): a lead-capture modal before download, asking for name + phone, posted to the same form backend.

## 8. Maps
- `ProjectMap` (single pin) and `PortfolioMap` (all pins, `fitBounds`) components built on react-leaflet. Use custom SVG markers coloured by status. Popups get thumbnail, name, status, "View project" and "Directions". Scroll-wheel zoom stays off until the map is clicked (so the page scrolls normally). Keyboard accessible. Lazy-load the map when scrolled into view.
- Coordinates come only from `projects.json`.
- Also expose a `MAP_PROVIDER` switch so a Google Maps Embed iframe (free, needs an API key in `VITE_GOOGLE_MAPS_EMBED_KEY`) can be used instead for single-project maps.

## 9. Design system
- Palette: [PREFERENCE: A "Warm earth" (sand #F4EDE4, terracotta #B8643C, deep charcoal #1F1F1F) | B "Klytos brand" (ink #1E1B3A, violet #5B2C83, sky #2E86DE, accent red #D7262B for CTAs only, off-white #FAFAF7) | C "Monochrome luxe" (bone #F5F3EE, graphite #2A2A2A, brass #B08D57)]. Expose the colours as Tailwind theme tokens (`brand`, `accent`, `surface`, `ink`).
- Type: [PREFERENCE: Fraunces + Inter | Cormorant Garamond + Manrope | Playfair Display + DM Sans]. Load them via `@fontsource` (self-hosted, no layout shift). Use a fluid type scale with `clamp()`.
- Spacious layout, max content width 1200px, 8px spacing grid, rounded-2xl cards, soft shadows, generous section padding (py-20 md:py-28).
- Motion: [PREFERENCE: subtle | moderate]: fade/slide-up on section enter, image hover zoom 1.03, mega-menu fade. No parallax on mobile.
- Accessibility: WCAG AA contrast, focus rings, skip link, semantic landmarks, alt text, form labels, `aria-expanded` on menus.

## 10. Other pages
- **About**: story (about text), values, approvals (GHMC), architects (SAAC), timeline of projects (from data), leadership [PREFERENCE].
- **Partner with us**: for landowners (joint development / development agreements). Cover why Klytos, the process (4 steps), what we look for (plot size, location, clear title), and a form (name, phone, plot location, plot size, message).
- **Contact**: office address, all three phone numbers (`tel:` links), WhatsApp button, email [PREFERENCE], an office map pin (use the Tulips coordinates as a temporary stand-in for the office until I give the exact office pin), and the form.
- **Privacy policy**: a simple, honest template covering what the forms collect and why.
- **Footer**: logo, tagline, quick links, the projects grouped by status, contact, Instagram, the disclaimer, and © year (auto).

## 11. SEO & analytics
- Per-page title/description, Open Graph image (the project hero), canonical URLs, `sitemap.xml` and `robots.txt` generated at build time, and JSON-LD (`Organization` on home; `Residence`/`Place` with geo on project pages).
- Analytics: [PREFERENCE: Vercel Analytics | Google Analytics 4 | none].

## 12. Quality bar
- Lighthouse ≥ 90 on mobile for Performance, Accessibility, Best Practices and SEO on the home and a project page.
- No console errors. TypeScript strict with no `any`. ESLint + Prettier configured.
- Works from 360px to 1920px wide.

## 13. When you finish, give me
1. A summary of what you built.
2. The project folder structure.
3. Instructions to run it locally.
4. Deployment instructions (GitHub → Vercel, including environment variables and the custom domain).
5. Any limitations or unfinished functionality.
6. The most useful files and components to understand first when I want to make changes (especially: how to add a new project, change a project's status, and swap images).

Work in small, verifiable steps: scaffold → data layer → layout/nav → home → project template → other pages → maps → PDFs → SEO → polish. Run the dev server and type-check after each step. Commit after each step with a clear message.
