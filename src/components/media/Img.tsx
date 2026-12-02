import { getImageInfo, srcSet } from '@/lib/assets'

interface ImgProps {
  src: string
  alt: string
  /** `sizes` attribute, e.g. "(min-width: 1024px) 50vw, 100vw" */
  sizes: string
  /** Hero/LCP images: eager + high fetch priority. Everything else lazy-loads. */
  priority?: boolean
  /** Classes for the <picture> wrapper */
  className?: string
  /** Classes for the <img> itself (object-fit etc.) */
  imgClassName?: string
  objectPosition?: string
}

/**
 * Responsive <picture> using the AVIF/WebP/JPEG variants produced by scripts/build-assets.mjs.
 * Falls back to the original file when an image is missing from the manifest.
 */
export default function Img({
  src,
  alt,
  sizes,
  priority = false,
  className,
  imgClassName,
  objectPosition,
}: ImgProps) {
  const info = getImageInfo(src)
  const loading = priority ? 'eager' : 'lazy'
  // React 18 doesn't know `fetchPriority`; the lowercase attribute passes straight through.
  const hints = priority ? { fetchpriority: 'high' } : {}
  const style = objectPosition ? { objectPosition } : undefined

  if (!info) {
    return (
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={[className, imgClassName].filter(Boolean).join(' ')}
        style={style}
        {...hints}
      />
    )
  }

  const fallbackWidth = info.widths.find((w) => w >= 1200) ?? info.widths[info.widths.length - 1]
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet(info, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(info, 'webp')} sizes={sizes} />
      <img
        src={`${info.base}-${fallbackWidth}.jpg`}
        srcSet={srcSet(info, 'jpg')}
        sizes={sizes}
        width={info.width}
        height={info.height}
        alt={alt}
        loading={loading}
        decoding="async"
        className={imgClassName}
        style={style}
        {...hints}
      />
    </picture>
  )
}
