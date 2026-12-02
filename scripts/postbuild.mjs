/**
 * Runs after `vite-react-ssg build`: writes dist/sitemap.xml and dist/robots.txt
 * from the same projects.json the site renders from.
 */
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { loadEnv } from 'vite'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'dist')
const env = { ...loadEnv('production', ROOT, 'VITE_'), ...process.env }
const SITE_URL = (env.VITE_SITE_URL || 'https://klytosconstructions.vercel.app').replace(/\/$/, '')

const data = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/projects.json'), 'utf8'))
const isKnown = (v) => typeof v === 'string' && v.trim() && !/\bconfirm\b/i.test(v)

const projectPaths = [
  ...data.projects,
  ...(data.upcoming ?? []).map((p) => ({ ...p, status: p.status ?? 'upcoming' })),
]
  .filter((p) => isKnown(p.slug) && isKnown(p.name) && isKnown(p.status))
  .map((p) => ({
    loc: `/projects/${p.status}/${p.slug}`,
    priority: p.status === 'current' ? 0.9 : 0.8,
  }))

const pages = [
  { loc: '/', priority: 1.0 },
  { loc: '/projects', priority: 0.9 },
  ...projectPaths,
  { loc: '/projects/upcoming', priority: 0.6 },
  { loc: '/about', priority: 0.7 },
  { loc: '/partner-with-us', priority: 0.7 },
  { loc: '/contact', priority: 0.7 },
  { loc: '/privacy-policy', priority: 0.2 },
]

const today = new Date().toISOString().slice(0, 10)
const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages
    .map(
      (p) =>
        `  <url><loc>${SITE_URL}${p.loc === '/' ? '/' : p.loc}</loc><lastmod>${today}</lastmod>` +
        `<priority>${p.priority.toFixed(1)}</priority></url>`,
    )
    .join('\n') +
  '\n</urlset>\n'

const robots = `User-agent: *\nAllow: /\nDisallow: /404\n\nSitemap: ${SITE_URL}/sitemap.xml\n`

await fs.writeFile(path.join(DIST, 'sitemap.xml'), xml)
await fs.writeFile(path.join(DIST, 'robots.txt'), robots)
console.log(`[postbuild] sitemap.xml (${pages.length} URLs) and robots.txt for ${SITE_URL}`)

/*
 * HTML tidy-up for performance. vite-react-ssg preloads every chunk reachable through dynamic
 * import(), which defeats lazy loading, and preloads every font subset. Here we:
 *  - drop preloads of chunks that are meant to load on demand (Leaflet map, lightbox)
 *  - keep font preloads for the Latin subsets only (the others load via unicode-range if needed)
 *  - move <meta charset> to the top of <head> (it must be in the first 1024 bytes)
 */
const LAZY_CHUNKS = /\/assets\/(LeafletMap|LightboxImpl)-[\w-]+\.(js|css)/
const KEEP_FONTS = /(fraunces|inter)-latin-wght-normal/

async function htmlFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map((e) => {
      const p = path.join(dir, e.name)
      if (e.isDirectory()) return htmlFiles(p)
      return Promise.resolve(e.name.endsWith('.html') ? [p] : [])
    }),
  )
  return nested.flat()
}

let tidied = 0
for (const file of await htmlFiles(DIST)) {
  const html = await fs.readFile(file, 'utf8')
  let out = html.replace(/<link\b[^>]*>/g, (tag) => {
    const href = tag.match(/href="([^"]+)"/)?.[1] ?? ''
    if (LAZY_CHUNKS.test(href)) return ''
    if (/as="font"/.test(tag) && !KEEP_FONTS.test(href)) return ''
    return tag
  })
  // Lazy chunks' CSS can also be inlined as <noscript> fallbacks by beasties
  out = out.replace(/<noscript><link[^>]*(LeafletMap|LightboxImpl)-[^>]*><\/noscript>/g, '')
  const charset = /<meta charset="UTF-8"\s*\/?>/i
  if (charset.test(out))
    out = out.replace(charset, '').replace('<head>', '<head><meta charset="UTF-8">')
  if (out !== html) {
    await fs.writeFile(file, out)
    tidied++
  }
}
console.log(`[postbuild] tidied preload hints in ${tidied} HTML files`)
