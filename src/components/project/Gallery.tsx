import { useState } from 'react'
import Img from '@/components/media/Img'
import Lightbox from '@/components/media/Lightbox'
import type { Project } from '@/data/projects'
import { imageAlt } from '@/lib/text'

/** Masonry-style gallery (CSS columns) that opens a zoomable lightbox. */
export default function Gallery({ project: p }: { project: Project }) {
  const [open, setOpen] = useState(-1)
  const items = p.images.gallery
  if (!items.length) return null
  const slides = items.map((src) => ({ src, alt: imageAlt(p, src) }))
  const label = p.status === 'completed' ? undefined : "Artist's impression"

  return (
    <>
      <ul className={`gap-4 ${items.length === 1 ? '' : 'columns-1 sm:columns-2'} [&>li]:mb-4`}>
        {slides.map((s, i) => (
          <li key={s.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group bg-surface-alt relative block w-full overflow-hidden rounded-2xl"
              aria-label={`Enlarge: ${s.alt}`}
            >
              <Img
                src={s.src}
                alt={s.alt}
                sizes={
                  items.length === 1
                    ? '(min-width: 1200px) 1150px, 100vw'
                    : '(min-width: 1200px) 570px, (min-width: 640px) 50vw, 100vw'
                }
                className="block"
                imgClassName="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              {label && (
                <span className="bg-ink/70 absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs text-white backdrop-blur">
                  {label}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
      <Lightbox slides={slides} index={open} onClose={() => setOpen(-1)} />
    </>
  )
}
