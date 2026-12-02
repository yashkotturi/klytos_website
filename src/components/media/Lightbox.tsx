import { lazy, Suspense } from 'react'
import { getImageInfo } from '@/lib/assets'

export interface LightboxSlide {
  src: string
  alt: string
}

const LightboxImpl = lazy(() => import('./LightboxImpl'))

/** Builds YARL slides with responsive srcSet from the asset manifest. */
export function toSlides(items: LightboxSlide[]) {
  return items.map(({ src, alt }) => {
    const info = getImageInfo(src)
    if (!info) return { src, alt }
    const largest = info.widths[info.widths.length - 1]
    return {
      src: `${info.base}-${largest}.jpg`,
      alt,
      width: info.width,
      height: info.height,
      srcSet: info.widths.map((w) => ({
        src: `${info.base}-${w}.webp`,
        width: w,
        height: Math.round((info.height / info.width) * w),
      })),
    }
  })
}

/**
 * Zoomable image lightbox (yet-another-react-lightbox + Zoom plugin).
 * The library is only downloaded the first time a lightbox opens.
 */
export default function Lightbox({
  slides,
  index,
  onClose,
}: {
  slides: LightboxSlide[]
  /** Index of the open slide, or -1 when closed */
  index: number
  onClose: () => void
}) {
  if (index < 0) return null
  return (
    <Suspense fallback={null}>
      <LightboxImpl slides={toSlides(slides)} index={index} onClose={onClose} />
    </Suspense>
  )
}
