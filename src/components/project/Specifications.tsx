import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import type { Specification } from '@/data/projects'

/**
 * Two-column accordion built on native <details>, so it works without JS and is
 * keyboard/screen-reader friendly. On desktop the first four items start open.
 */
export default function Specifications({ items }: { items: Specification[] }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(min-width: 1024px)').matches) return
    ref.current
      ?.querySelectorAll('details')
      .forEach((d, i) => {
        if (i < 4) d.open = true
      })
  }, [])

  if (!items.length) return null
  return (
    <div ref={ref} className="grid items-start gap-x-8 gap-y-3 md:grid-cols-2">
      {items.map((s) => (
        <details key={s.title} className="group rounded-2xl border border-line bg-card [&[open]]:shadow-soft">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
            {s.title}
            <ChevronDown
              className="size-5 shrink-0 text-muted transition-transform group-[[open]]:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="-mt-1 px-5 pb-5 leading-relaxed text-muted">{s.text}</p>
        </details>
      ))}
    </div>
  )
}
