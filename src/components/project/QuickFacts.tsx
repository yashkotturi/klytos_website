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
    <section aria-label="Quick facts" className="border-line bg-card border-b">
      <dl className="container-site grid grid-cols-2 gap-x-6 gap-y-6 py-8 sm:grid-cols-3 lg:flex lg:justify-between">
        {facts.map(({ label, value, icon: Icon }) => (
          <div key={label}>
            <dt className="text-muted flex items-center gap-2 text-xs tracking-wide uppercase">
              <Icon className="text-accent size-4 shrink-0" aria-hidden="true" />
              {label}
            </dt>
            <dd className="font-display text-ink mt-1 text-lg">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
