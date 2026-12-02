import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { upcomingTeasers, type Project } from '@/data/projects'
import ProjectCard from './ProjectCard'

/** Card grid. When filtering to "upcoming" with no data yet, shows the register-interest teaser. */
export default function ProjectGrid({
  items,
  showUpcomingTeaser = false,
}: {
  items: Project[]
  showUpcomingTeaser?: boolean
}) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <li key={p.slug} className="flex">
          <div className="w-full">
            <ProjectCard project={p} />
          </div>
        </li>
      ))}
      {showUpcomingTeaser && <UpcomingTeaserCard />}
    </ul>
  )
}

export function UpcomingTeaserCard() {
  const teaser = upcomingTeasers[0]?.teaser || 'New homes are on the drawing board.'
  return (
    <li className="flex">
      <Link
        to="/projects/upcoming"
        className="group border-ink/20 bg-surface hover:border-brand hover:bg-brand-soft flex min-h-72 w-full flex-col justify-between rounded-2xl border border-dashed p-8 transition-colors"
      >
        <span className="eyebrow !text-status-upcoming">Upcoming</span>
        <span>
          <span className="font-display text-h3 text-ink block">Something new is coming</span>
          <span className="text-muted mt-2 block">{teaser}</span>
          <span className="text-brand mt-6 inline-flex items-center gap-1.5 font-medium">
            Register interest
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </span>
      </Link>
    </li>
  )
}
