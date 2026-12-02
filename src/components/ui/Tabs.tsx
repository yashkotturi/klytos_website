import { useRef, type KeyboardEvent } from 'react'

export interface TabOption<T extends string> {
  value: T
  label: string
  count?: number
}

/**
 * Accessible tab list (WAI-ARIA tabs pattern: arrow keys, Home/End, roving tabindex).
 * Pair each tab with a panel whose id is `${idBase}-panel`.
 */
export default function Tabs<T extends string>({
  options,
  value,
  onChange,
  idBase,
  label,
  className = '',
}: {
  options: TabOption<T>[]
  value: T
  onChange: (v: T) => void
  idBase: string
  label: string
  className?: string
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(e: KeyboardEvent, i: number) {
    const last = options.length - 1
    const next =
      e.key === 'ArrowRight'
        ? i === last
          ? 0
          : i + 1
        : e.key === 'ArrowLeft'
          ? i === 0
            ? last
            : i - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : -1
    if (next < 0) return
    e.preventDefault()
    const opt = options[next]
    if (!opt) return
    onChange(opt.value)
    refs.current[next]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      className={`border-line bg-card inline-flex max-w-full gap-1 overflow-x-auto rounded-full border p-1 ${className}`}
    >
      {options.map((o, i) => {
        const selected = o.value === value
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${idBase}-tab-${o.value}`}
            aria-selected={selected}
            aria-controls={`${idBase}-panel`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              selected ? 'bg-ink text-white' : 'text-ink-soft hover:bg-ink/5'
            }`}
          >
            {o.label}
            {o.count !== undefined && (
              <span className={`ml-1.5 ${selected ? 'text-white/70' : 'text-muted'}`}>
                {o.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
