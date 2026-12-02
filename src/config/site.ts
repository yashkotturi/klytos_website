/**
 * Site-wide settings and marketing copy that is NOT project data.
 * Project content lives only in src/data/projects.json.
 */
import { projects, projectsByStatus } from '@/data/projects'

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://www.klytosconstructions.com').replace(
  /\/$/,
  '',
)

/* ---------------------------------------------------------------- maps */

/** 'osm' = interactive Leaflet + OpenStreetMap everywhere.
 *  'google' = single-project maps use a Google Maps Embed iframe (needs VITE_GOOGLE_MAPS_EMBED_KEY);
 *  the portfolio map always stays on Leaflet. */
export const MAP_PROVIDER: 'osm' | 'google' = 'osm'

export const MAP_TILES = {
  url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19,
}

export const GOOGLE_MAPS_EMBED_KEY = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY ?? ''

/** Temporary stand-in for the office pin (Tulips, Haripuri Colony) until the exact office pin is supplied. */
export const OFFICE_PIN_PROJECT_SLUG = 'tulips-haripuri'

/* ---------------------------------------------------------------- forms */

export const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY ?? ''

export const features = {
  /** Ask for name + phone before a brochure download. */
  brochureLeadCapture: false,
}

/* ---------------------------------------------------------------- home */

export const hero = {
  headline: 'Engineering Excellence. Building Legacies.',
  subline:
    'Independent luxury apartments in Kothapet & Hayathnagar, designed so most homes have a whole floor to themselves.',
}

/** Numbers band. Set a value to null to hide that item; the band hides when every value is null. */
export const stats: { label: string; value: number | null; suffix?: string }[] = [
  { label: 'Projects delivered', value: projectsByStatus('completed').length || null },
  { label: 'Under construction', value: projectsByStatus('current').length || null },
  { label: 'Homes delivered', value: null, suffix: '+' },
  { label: 'Years of building', value: null, suffix: '+' },
]

/**
 * Instagram strip. Drop square images into public/instagram/ and list the file names here.
 * Each tile links out to the Instagram profile. With no tiles, a simple follow link is shown.
 */
export const instagramTiles: { file: string; alt: string }[] = []

/** Total number of projects, handy for copy. */
export const projectCount = projects.length
