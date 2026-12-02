/**
 * Typed accessors for src/data/projects.json, the single source of truth for project content.
 *
 * Rules applied here (so components never have to think about them):
 * - Any string value containing the word "confirm" is treated as unknown and becomes `undefined`.
 * - Named list references (e.g. "amenities": "tulipsAmenities") are resolved from `lists`.
 * - Upcoming entries whose name is still "confirm" become teasers, not project pages.
 */
import raw from './projects.json'

export type ProjectStatus = 'current' | 'completed' | 'upcoming'

export const PROJECT_STATUSES: readonly ProjectStatus[] = ['current', 'completed', 'upcoming']

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  current: 'Current',
  completed: 'Completed',
  upcoming: 'Upcoming',
}

export interface AreaRow {
  label: string
  value: string
}

export interface Specification {
  title: string
  text: string
}

export interface ProgressUpdate {
  date: string
  title: string
  text?: string
  images: string[]
}

export interface Coordinates {
  lat: number
  lng: number
  approximate: boolean
}

export interface ProjectImages {
  hero?: string
  /** CSS object-position for the hero crop, e.g. "50% 35%". Optional `images.heroPosition` in JSON. */
  heroPosition: string
  gallery: string[]
  floorPlans: string[]
  locationMap?: string
  logo?: string
}

export interface Project {
  slug: string
  name: string
  location: string
  displayName: string
  status: ProjectStatus
  tagline?: string
  headline?: string
  configuration: {
    bhk?: string
    floors?: string
    totalFlats?: string
    flatsPerFloor?: string
  }
  areaStatement: AreaRow[]
  address?: string
  coordinates?: Coordinates
  mapLink?: string
  amenities: string[]
  specifications: Specification[]
  locationHighlights: string[]
  images: ProjectImages
  brochure?: string
  possession?: string
  completedYear?: string
  rera?: string
  constructionProgress: ProgressUpdate[]
  /** Site path, e.g. /projects/current/urban-edge-alkapuri */
  path: string
}

export interface UpcomingTeaser {
  slug: string
  teaser: string
}

export interface Company {
  name: string
  tagline: string
  about: string
  values: string[]
  office?: string
  phones: string[]
  /** Digits only, international format without "+", for wa.me links */
  whatsapp?: string
  email?: string
  instagram?: string
  approvals?: string
  architects?: { name: string; address?: string }
}

/* ------------------------------------------------------------------ helpers */

type Json = unknown

const isRecord = (v: Json): v is Record<string, Json> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

/** Returns the value as a string, or undefined if missing or still marked "confirm". */
export function known(v: Json): string | undefined {
  if (typeof v === 'number' && Number.isFinite(v)) return String(v)
  if (typeof v !== 'string') return undefined
  const s = v.trim()
  if (!s || /\bconfirm\b/i.test(s)) return undefined
  return s
}

const strings = (v: Json): string[] =>
  Array.isArray(v) ? v.map(known).filter((s): s is string => Boolean(s)) : []

const lists: Record<string, Json> = isRecord(raw.lists) ? raw.lists : {}

/** A field may be an inline array or the name of an entry in `lists`. */
function resolveList(v: Json): Json[] {
  if (Array.isArray(v)) return v
  if (typeof v === 'string' && Array.isArray(lists[v])) return lists[v] as Json[]
  return []
}

function toSpecs(v: Json): Specification[] {
  return resolveList(v).flatMap((item) => {
    if (!isRecord(item)) return []
    const title = known(item.title)
    const text = known(item.text)
    return title && text ? [{ title, text }] : []
  })
}

function toAreaRows(v: Json): AreaRow[] {
  return resolveList(v).flatMap((item) => {
    if (!isRecord(item)) return []
    const label = known(item.label)
    const value = known(item.value)
    return label && value ? [{ label, value }] : []
  })
}

function toProgress(v: Json): ProgressUpdate[] {
  if (!Array.isArray(v)) return []
  return v.flatMap((item) => {
    if (!isRecord(item)) return []
    const date = known(item.date)
    const title = known(item.title)
    if (!date || !title) return []
    return [{ date, title, text: known(item.text), images: strings(item.images) }]
  })
}

function toCoordinates(v: Json): Coordinates | undefined {
  if (!isRecord(v)) return undefined
  const { lat, lng } = v
  if (typeof lat !== 'number' || typeof lng !== 'number') return undefined
  return { lat, lng, approximate: v.approximate === true }
}

function toStatus(v: Json): ProjectStatus | undefined {
  return typeof v === 'string' && (PROJECT_STATUSES as readonly string[]).includes(v)
    ? (v as ProjectStatus)
    : undefined
}

function toProject(item: Json, fallbackStatus?: ProjectStatus): Project | undefined {
  if (!isRecord(item)) return undefined
  const slug = known(item.slug)
  const name = known(item.name)
  const status = toStatus(item.status) ?? fallbackStatus
  if (!slug || !name || !status) return undefined
  const location = known(item.location) ?? ''
  const cfg = isRecord(item.configuration) ? item.configuration : {}
  const img = isRecord(item.images) ? item.images : {}
  return {
    slug,
    name,
    location,
    displayName: known(item.displayName) ?? (location ? `${name}, ${location}` : name),
    status,
    tagline: known(item.tagline),
    headline: known(item.headline),
    configuration: {
      bhk: known(cfg.bhk),
      floors: known(cfg.floors),
      totalFlats: known(cfg.totalFlats),
      flatsPerFloor: known(cfg.flatsPerFloor),
    },
    areaStatement: toAreaRows(item.areaStatement),
    address: known(item.address),
    coordinates: toCoordinates(item.coordinates),
    mapLink: known(item.mapLink),
    amenities: strings(resolveList(item.amenities)),
    specifications: toSpecs(item.specifications),
    locationHighlights: strings(resolveList(item.locationHighlights)),
    images: {
      hero: known(img.hero),
      heroPosition: known(img.heroPosition) ?? '50% 40%',
      gallery: strings(img.gallery),
      floorPlans: strings(img.floorPlans),
      locationMap: known(img.locationMap),
      logo: known(img.logo),
    },
    brochure: known(item.brochure),
    possession: known(item.possession),
    completedYear: known(item.completedYear),
    rera: known(item.rera),
    constructionProgress: toProgress(item.constructionProgress),
    path: `/projects/${status}/${slug}`,
  }
}

/* ------------------------------------------------------------------ data */

const upcomingRaw: Json[] = Array.isArray(raw.upcoming) ? raw.upcoming : []

/** Every project with enough data for its own page, in JSON order (current first, then the rest). */
export const projects: Project[] = [
  ...raw.projects.map((p) => toProject(p)),
  ...upcomingRaw.map((p) => toProject(p, 'upcoming')),
].filter((p): p is Project => Boolean(p))

/** Upcoming entries that do not have real data yet; shown as a teaser on /projects/upcoming. */
export const upcomingTeasers: UpcomingTeaser[] = upcomingRaw.flatMap((item) => {
  if (!isRecord(item) || known(item.name)) return []
  const teaser = typeof item.teaser === 'string' ? item.teaser : ''
  return [{ slug: typeof item.slug === 'string' ? item.slug : 'upcoming', teaser }]
})

export const projectsByStatus = (status: ProjectStatus): Project[] =>
  projects.filter((p) => p.status === status)

export const getProject = (status: string | undefined, slug: string | undefined) =>
  projects.find((p) => p.status === status && p.slug === slug)

export function getAdjacentProjects(project: Project) {
  const i = projects.findIndex((p) => p.slug === project.slug)
  const n = projects.length
  if (n < 2 || i < 0) return { prev: undefined, next: undefined }
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] }
}

export const featuredProject: Project | undefined = projectsByStatus('current')[0] ?? projects[0]

/** First area row that best represents the unit size (super built-up, saleable, built-up…). */
export function primaryArea(p: Project): AreaRow | undefined {
  for (const re of [/super built-up/i, /saleable/i, /built-up/i, /carpet/i]) {
    const row = p.areaStatement.find((r) => re.test(r.label))
    if (row) return row
  }
  // Otherwise (e.g. one row per flat type) show the range of sft values.
  const sizes = p.areaStatement
    .map((r) => r.value.match(/([\d,]+)\s*sft/i)?.[1])
    .filter((s): s is string => Boolean(s))
    .map((s) => Number(s.replace(/,/g, '')))
    .filter((n) => n > 0)
  if (!sizes.length) return undefined
  const fmt = (n: number) => n.toLocaleString('en-IN')
  const min = Math.min(...sizes)
  const max = Math.max(...sizes)
  return {
    label: 'Unit area',
    value: min === max ? `${fmt(min)} sft` : `${fmt(min)}–${fmt(max)} sft`,
  }
}

export function directionsUrl(p: Pick<Project, 'coordinates' | 'mapLink'>): string | undefined {
  if (p.mapLink) return p.mapLink
  if (!p.coordinates) return undefined
  const { lat, lng } = p.coordinates
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
}

/* ------------------------------------------------------------------ company */

const c = raw.company

function digits(v: Json): string | undefined {
  if (typeof v !== 'string') return undefined
  const match = v.match(/\+?[\d\s-]{10,}/)
  const d = match?.[0].replace(/\D/g, '')
  return d && d.length >= 10 ? d : undefined
}

const architectsRaw = known(c.architects)

export const company: Company = {
  name: c.name,
  tagline: c.tagline,
  about: c.about,
  values: strings(c.values),
  office: known(c.office),
  phones: strings(c.phones),
  // The JSON still asks to confirm which number takes WhatsApp. We use the number it lists
  // (it is also the first phone) so the click-to-chat fallback works; see README.
  whatsapp: digits(c.whatsapp) ?? digits(c.phones[0]),
  email: known(c.email),
  instagram: known(c.instagram),
  approvals: known(c.approvals),
  architects: architectsRaw
    ? {
        name: architectsRaw.split(/\s+-\s+/)[0] ?? architectsRaw,
        address:
          architectsRaw
            .split(/\s+-\s+/)
            .slice(1)
            .join(' - ') || undefined,
      }
    : undefined,
}

export const disclaimer: string = raw.disclaimer

/* ------------------------------------------------------------------ dev checks */

if (import.meta.env.DEV && typeof window !== 'undefined') {
  for (const p of projects) {
    if (p.coordinates?.approximate) {
      console.warn(
        `[projects.json] "${p.displayName}" uses approximate coordinates. Replace them with the exact pin.`,
      )
    }
  }
}
