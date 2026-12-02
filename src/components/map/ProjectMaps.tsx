import { GOOGLE_MAPS_EMBED_KEY, MAP_PROVIDER } from '@/config/site'
import { directionsUrl, projects, type Project } from '@/data/projects'
import { statusText } from '@/components/ui/StatusChip'
import MapFrame from './MapFrame'
import type { MapPin } from './types'

export function projectPin(p: Project): MapPin | undefined {
  if (!p.coordinates) return undefined
  return {
    id: p.slug,
    lat: p.coordinates.lat,
    lng: p.coordinates.lng,
    title: p.displayName,
    status: p.status,
    subtitle: statusText(p.status),
    href: p.path,
    thumb: p.images.hero,
    directions: directionsUrl(p),
  }
}

/** Single-project map. Uses Google Maps Embed when MAP_PROVIDER = 'google' and a key is set. */
export function ProjectMap({ project, className }: { project: Project; className?: string }) {
  const pin = projectPin(project)
  if (!pin) return null
  if (MAP_PROVIDER === 'google' && GOOGLE_MAPS_EMBED_KEY) {
    const q = encodeURIComponent(`${pin.lat},${pin.lng}`)
    return (
      <div
        className={`border-line overflow-hidden rounded-2xl border ${className ?? 'aspect-[16/9]'}`}
      >
        <iframe
          title={`Map showing ${project.displayName}`}
          src={`https://www.google.com/maps/embed/v1/place?key=${GOOGLE_MAPS_EMBED_KEY}&q=${q}&zoom=16`}
          className="size-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    )
  }
  return (
    <MapFrame
      pins={[{ ...pin, href: undefined }]}
      zoom={16}
      label={`Map showing ${project.displayName}`}
      className={className}
    />
  )
}

/** All projects with coordinates, colour-coded by status, fitted to bounds. */
export function PortfolioMap({ className }: { className?: string }) {
  const pins = projects.map(projectPin).filter((p): p is MapPin => Boolean(p))
  if (!pins.length) return null
  return <MapFrame pins={pins} label="Map of Klytos projects" className={className} />
}
