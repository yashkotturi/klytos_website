import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import Img from '@/components/media/Img'
import Lightbox from '@/components/media/Lightbox'
import Tabs from '@/components/ui/Tabs'
import type { Project } from '@/data/projects'
import { floorPlanLabel } from '@/lib/text'

export default function FloorPlans({ project: p }: { project: Project }) {
  const plans = p.images.floorPlans.map((src, i, all) => ({
    src,
    label: floorPlanLabel(src, i, all.length),
  }))
  const [active, setActive] = useState(plans[0]?.src ?? '')
  const [open, setOpen] = useState(-1)
  if (!plans.length && !p.areaStatement.length) return null

  const index = Math.max(
    0,
    plans.findIndex((pl) => pl.src === active),
  )
  const current = plans[index]
  const slides = plans.map((pl) => ({
    src: pl.src,
    alt: `${p.displayName}, ${pl.label.toLowerCase()}`,
  }))

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {current && (
        <div className="lg:col-span-8">
          {plans.length > 1 && (
            <Tabs
              idBase="plans"
              label="Floor plans"
              options={plans.map((pl) => ({ value: pl.src, label: pl.label }))}
              value={current.src}
              onChange={setActive}
              className="mb-5"
            />
          )}
          <div id="plans-panel" role={plans.length > 1 ? 'tabpanel' : undefined}>
            <button
              type="button"
              onClick={() => setOpen(index)}
              className="group border-line relative block w-full overflow-hidden rounded-2xl border bg-white p-3 sm:p-6"
              aria-label={`Enlarge ${current.label.toLowerCase()}`}
            >
              <Img
                key={current.src}
                src={current.src}
                alt={slides[index]?.alt ?? ''}
                sizes="(min-width: 1024px) 760px, 100vw"
                className="block"
                imgClassName="mx-auto max-h-[70vh] w-full object-contain"
              />
              <span className="bg-ink/80 absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-white opacity-90 transition-opacity group-hover:opacity-100">
                <Maximize2 className="size-3.5" aria-hidden="true" /> Click to zoom
              </span>
            </button>
          </div>
        </div>
      )}

      {p.areaStatement.length > 0 && (
        <div className={current ? 'lg:col-span-4' : 'lg:col-span-6'}>
          <div className="bg-card shadow-soft rounded-2xl p-6 lg:sticky lg:top-24">
            <h3 className="text-h3">Area statement</h3>
            <table className="mt-4 w-full text-left text-sm">
              <caption className="sr-only">Area statement for {p.displayName}</caption>
              <tbody className="divide-line divide-y">
                {p.areaStatement.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="text-muted py-3 pr-4 font-normal">
                      {row.label}
                    </th>
                    <td className="text-ink py-3 text-right font-medium">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      <Lightbox slides={slides} index={open} onClose={() => setOpen(-1)} />
    </div>
  )
}
