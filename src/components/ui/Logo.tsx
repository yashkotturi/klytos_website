import {
  CHEVRON,
  LOGO_COLORS,
  MARK_VIEWBOX,
  TOWER_PATHS,
  WORDMARK_PATHS,
  WORDMARK_VIEWBOX,
} from './logoPaths'

/**
 * Klytos logo, drawn from the brand artwork in public/brand/logo.png
 * (full stacked version with tagline: public/brand/logo.svg).
 * On dark backgrounds (`invert`) the towers lighten and the lettering turns white.
 */
export function LogoMark({
  className = 'h-11 w-auto',
  invert = false,
}: {
  className?: string
  invert?: boolean
}) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} aria-hidden="true" focusable="false">
      <g fill={invert ? 'rgb(255 255 255 / 0.55)' : LOGO_COLORS.tower}>
        {TOWER_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path fill={LOGO_COLORS.blue} d={CHEVRON.blue} />
      <path fill={LOGO_COLORS.purple} d={CHEVRON.purple} />
    </svg>
  )
}

export default function Logo({ invert = false }: { invert?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark invert={invert} />
      <svg
        viewBox={WORDMARK_VIEWBOX}
        className="h-7 w-auto"
        fill={invert ? '#fff' : LOGO_COLORS.red}
        aria-hidden="true"
        focusable="false"
      >
        {WORDMARK_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      <span className="sr-only">Klytos Constructions</span>
    </span>
  )
}
