import { useState } from 'react'
import { Maximize2, Navigation } from 'lucide-react'
import Img from '@/components/media/Img'
import Lightbox from '@/components/media/Lightbox'
import { ButtonAnchor } from '@/components/ui/Button'
import { ProjectMap } from '@/components/map/ProjectMaps'
import { directionsUrl, type Project } from '@/data/projects'
import { imageAlt } from '@/lib/text'
import { featureIcon } from './featureIcon'

export default function LocationSection({ project: p }: { project: Project }) {
  const [open, setOpen] = useState(-1)
  const directions = directionsUrl(p)
  const mapImg = p.images.locationMap

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <ProjectMap project={p} className="aspect-[4/3]" />
        {directions && (
          <ButtonAnchor
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="mt-5"
          >
            <Navigation className="size-4" aria-hidden="true" /> Get directions
          </ButtonAnchor>
        )}
      </div>
      <div className="space-y-8 lg:col-span-5">
        {p.address && (
          <div>
            <h3 className="text-muted text-sm font-semibold tracking-wide uppercase">Address</h3>
            <address className="text-ink mt-2 text-lg not-italic">{p.address}</address>
          </div>
        )}
        {p.locationHighlights.length > 0 && (
          <div>
            <h3 className="text-muted text-sm font-semibold tracking-wide uppercase">Nearby</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.locationHighlights.map((h) => {
                const Icon = featureIcon(h)
                return (
                  <li
                    key={h}
                    className="border-line bg-card text-ink-soft inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm"
                  >
                    <Icon className="text-accent size-3.5" aria-hidden="true" /> {h}
                  </li>
                )
              })}
            </ul>
          </div>
        )}
        {mapImg && (
          <div>
            <h3 className="text-muted text-sm font-semibold tracking-wide uppercase">
              Location map
            </h3>
            <button
              type="button"
              onClick={() => setOpen(0)}
              className="group border-line relative mt-3 block w-full overflow-hidden rounded-2xl border bg-white"
              aria-label="Enlarge location map"
            >
              <Img
                src={mapImg}
                alt={imageAlt(p, mapImg)}
                sizes="(min-width: 1024px) 460px, 100vw"
                className="block"
                imgClassName="h-auto w-full object-contain"
              />
              <span className="bg-ink/80 absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-white">
                <Maximize2 className="size-3.5" aria-hidden="true" /> Enlarge
              </span>
            </button>
            <Lightbox
              slides={[{ src: mapImg, alt: imageAlt(p, mapImg) }]}
              index={open}
              onClose={() => setOpen(-1)}
            />
          </div>
        )}
      </div>
    </div>
  )
}
