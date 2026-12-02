/**
 * Klytos mark (the blue/violet "K" chevrons from the brand logo) plus wordmark.
 * Swap for an official SVG logo when available.
 */
export function LogoMark({ className = 'size-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect x="6" y="8" width="5" height="50" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="14" y="16" width="5" height="42" rx="1" fill="currentColor" opacity="0.3" />
      <path d="M41 10 23 32h14l18-22z" fill="#3d9be9" />
      <path d="M23 32l18 22h14L37 32z" fill="#7b4bc4" />
    </svg>
  )
}

export default function Logo({ invert = false }: { invert?: boolean }) {
  return (
    <span className={`flex items-center gap-2.5 ${invert ? 'text-white' : 'text-ink'}`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-semibold tracking-[0.06em]">KLYTOS</span>{' '}
        <span className="mt-1 text-[0.6rem] font-medium tracking-[0.32em] opacity-80">
          CONSTRUCTIONS
        </span>
      </span>
    </span>
  )
}
