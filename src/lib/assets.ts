import manifest from '@/data/assets-manifest.json'

export interface ImageInfo {
  width: number
  height: number
  widths: number[]
  base: string
}

const images: Record<string, ImageInfo | undefined> = manifest.images
const files: Record<string, number | undefined> = manifest.files

export const getImageInfo = (src: string): ImageInfo | undefined => images[src]

export function srcSet(info: ImageInfo, ext: 'avif' | 'webp' | 'jpg'): string {
  return info.widths.map((w) => `${info.base}-${w}.${ext} ${w}w`).join(', ')
}

/** Closest generated JPEG to the requested width (used for og:image and plain fallbacks). */
export function variantUrl(src: string, target = 1200): string {
  const info = images[src]
  if (!info) return src
  const w = info.widths.reduce((best, cur) =>
    Math.abs(cur - target) < Math.abs(best - target) ? cur : best,
  )
  return `${info.base}-${w}.jpg`
}

export function fileSize(path: string | undefined): string | undefined {
  const bytes = path ? files[path] : undefined
  if (!bytes) return undefined
  return bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.round(bytes / 1024)} KB`
}
