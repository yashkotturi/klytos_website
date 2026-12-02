/**
 * Prebuild asset pipeline.
 *
 * - Reads every raster image under public/projects/ and public/instagram/
 * - Trims flat white borders left over from brochure crops (not for instagram tiles)
 * - Writes responsive AVIF / WebP / JPEG variants to public/img/<same path>-<width>.<ext>
 * - Records intrinsic size + generated widths in src/data/assets-manifest.json
 * - Records brochure file sizes so the UI can show "Download (3.3 MB)"
 *
 * Re-runs are incremental: a variant is only regenerated when the source is newer.
 * Run manually with `npm run assets` (it also runs automatically before dev/build/typecheck).
 */
import { promises as fs } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = process.cwd()
const PUBLIC = path.join(ROOT, 'public')
const OUT = path.join(PUBLIC, 'img')
const MANIFEST = path.join(ROOT, 'src', 'data', 'assets-manifest.json')
const SOURCE_DIRS = ['projects', 'instagram']
const BROCHURE_DIR = 'brochures'
const WIDTHS = [480, 800, 1200, 1600, 2400]
const FORMATS = [
  ['avif', (s) => s.avif({ quality: 55, effort: 4 })],
  ['webp', (s) => s.webp({ quality: 74 })],
  ['jpg', (s) => s.jpeg({ quality: 78, mozjpeg: true, progressive: true })],
]
const IMAGE_RE = /\.(jpe?g|png|webp)$/i

async function walk(dir) {
  let entries
  try {
    entries = await fs.readdir(dir, { withFileTypes: true })
  } catch {
    return []
  }
  const files = await Promise.all(
    entries.map((e) => {
      const p = path.join(dir, e.name)
      return e.isDirectory() ? walk(p) : Promise.resolve([p])
    }),
  )
  return files.flat()
}

async function isFresh(src, out) {
  try {
    const [a, b] = await Promise.all([fs.stat(src), fs.stat(out)])
    return b.mtimeMs >= a.mtimeMs
  } catch {
    return false
  }
}

async function processImage(file) {
  const rel = path.relative(PUBLIC, file).split(path.sep).join('/')
  const publicSrc = `/${rel}`
  const base = rel.replace(IMAGE_RE, '')
  const shouldTrim = !rel.startsWith('instagram/')

  let pipeline = sharp(file).rotate()
  if (shouldTrim) pipeline = pipeline.trim({ background: '#ffffff', threshold: 18 })
  const { data, info } = await pipeline.toBuffer({ resolveWithObject: true })
  const width = info.width
  const height = info.height

  const widths = WIDTHS.filter((w) => w < width)
  if (!widths.includes(Math.min(width, 2400))) widths.push(Math.min(width, 2400))

  let generated = 0
  for (const w of widths) {
    for (const [ext, encode] of FORMATS) {
      const out = path.join(OUT, `${base}-${w}.${ext}`)
      if (await isFresh(file, out)) continue
      await fs.mkdir(path.dirname(out), { recursive: true })
      await encode(sharp(data).resize({ width: w, withoutEnlargement: true })).toFile(out)
      generated++
    }
  }
  return { publicSrc, entry: { width, height, widths, base: `/img/${base}` }, generated }
}

async function main() {
  const t0 = Date.now()
  const images = {}
  let generated = 0
  for (const dir of SOURCE_DIRS) {
    const files = (await walk(path.join(PUBLIC, dir))).filter((f) => IMAGE_RE.test(f))
    for (const f of files) {
      const r = await processImage(f)
      images[r.publicSrc] = r.entry
      generated += r.generated
    }
  }

  const files = {}
  for (const f of await walk(path.join(PUBLIC, BROCHURE_DIR))) {
    const rel = `/${path.relative(PUBLIC, f).split(path.sep).join('/')}`
    files[rel] = (await fs.stat(f)).size
  }

  const sortKeys = (o) =>
    Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)))
  const manifest =
    JSON.stringify({ images: sortKeys(images), files: sortKeys(files) }, null, 2) + '\n'
  let previous = ''
  try {
    previous = await fs.readFile(MANIFEST, 'utf8')
  } catch {
    /* first run */
  }
  if (previous !== manifest) await fs.writeFile(MANIFEST, manifest)

  console.log(
    `[assets] ${Object.keys(images).length} images (${generated} variants written), ` +
      `${Object.keys(files).length} brochures in ${((Date.now() - t0) / 1000).toFixed(1)}s`,
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
