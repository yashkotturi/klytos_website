import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { MapPinned } from 'lucide-react'
import type { MapPin } from './types'

const LeafletMap = lazy(() => import('./LeafletMap'))

/**
 * Reserves space for a map and only loads Leaflet (JS, CSS and tiles) once the frame
 * is close to the viewport. Leaflet never runs during static pre-rendering.
 */
export default function MapFrame({
  pins,
  zoom,
  label,
  className = 'aspect-[4/3] sm:aspect-[16/9]',
}: {
  pins: MapPin[]
  zoom?: number
  label: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '300px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const placeholder = (
    <div className="text-muted grid size-full place-items-center text-sm">
      <span className="flex items-center gap-2">
        <MapPinned className="size-5" aria-hidden="true" /> Loading map…
      </span>
    </div>
  )

  return (
    <div
      ref={ref}
      role="region"
      aria-label={label}
      className={`border-line bg-surface-alt relative isolate overflow-hidden rounded-2xl border ${className}`}
    >
      {visible ? (
        <Suspense fallback={placeholder}>
          <LeafletMap pins={pins} zoom={zoom} />
        </Suspense>
      ) : (
        placeholder
      )}
    </div>
  )
}
