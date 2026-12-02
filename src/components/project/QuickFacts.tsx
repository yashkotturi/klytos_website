import { BedDouble, Building2, Home, Layers, Ruler } from 'lucide-react'
import { primaryArea, type Project } from '@/data/projects'

export default function QuickFacts({ project: p }: { project: Project }) {
  const area = primaryArea(p)
  const facts = [
    { label: 'Configuration', value: p.configuration.bhk, icon: BedDouble },
    { label: 'Floors', value: p.configuration.floors, icon: Building2 },
    { label: 'Total flats', value: p.configuration.totalFlats, icon: Home },
    { label: 'Flats per floor', value: p.configuration.flatsPerFloor, icon: Layers },
    { label: area?.label ?? 'Area', value: area?.value, icon: Ruler },
  ].filter((f) => f.value)
  if (!facts.length) return null

  return (
    <section aria-label="Quick facts" className="border-b border-line bg-card">
      <dl className="container-site grid grid-cols-2 gap-x-6 gap-y-6 py-8 sm:grid-cols-3 lg:flex lg:justify-between">
        {facts.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-start gap-3">
            <Icon className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <dt className="text-xs tracking-wide text-muted uppercase">{label}</dt>
              <dd className="mt-1 font-display text-lg text-ink">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}
