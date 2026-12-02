import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { m } from 'framer-motion'
import Img from '@/components/media/Img'
import StatusChip from '@/components/ui/StatusChip'
import { PROJECT_STATUSES, STATUS_LABEL, projectsByStatus, upcomingTeasers } from '@/data/projects'

/** Desktop Projects dropdown: three columns (Current / Completed / Upcoming). */
export default function MegaMenu({ id, onNavigate }: { id: string; onNavigate: () => void }) {
  return (
    <m.div
      id={id}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="absolute inset-x-0 top-full border-t border-line bg-card shadow-lift"
    >
      <div className="container-site grid grid-cols-3 gap-10 py-10">
        {PROJECT_STATUSES.map((status) => {
          const items = projectsByStatus(status)
          return (
            <div key={status}>
              <p className="eyebrow">{STATUS_LABEL[status]}</p>
              <ul className="mt-4 space-y-2">
                {items.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to={p.path}
                      onClick={onNavigate}
                      className="group flex items-center gap-3 rounded-xl p-2 -mx-2 transition-colors hover:bg-surface"
                    >
                      <span className="block size-14 shrink-0 overflow-hidden rounded-lg bg-surface-alt">
                        {p.images.hero && (
                          <Img
                            src={p.images.hero}
                            alt=""
                            sizes="56px"
                            className="block size-full"
                            imgClassName="size-full object-cover"
                            objectPosition={p.images.heroPosition}
                          />
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium text-ink group-hover:text-brand">
                          {p.name}, {p.location}
                        </span>
                        <StatusChip status={p.status} className="mt-1" />
                      </span>
                    </Link>
                  </li>
                ))}
                {status === 'upcoming' && items.length === 0 && (
                  <li>
                    <Link
                      to="/projects/upcoming"
                      onClick={onNavigate}
                      className="block rounded-xl border border-dashed border-line p-4 text-sm text-muted transition-colors hover:border-brand hover:text-ink"
                    >
                      {upcomingTeasers[0]?.teaser || 'New projects are on the way.'}
                      <span className="mt-2 flex items-center gap-1 font-medium text-brand">
                        Register interest <ArrowRight className="size-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          )
        })}
      </div>
      <div className="border-t border-line bg-surface">
        <div className="container-site py-4">
          <Link
            to="/projects"
            onClick={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
          >
            View all projects <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </m.div>
  )
}
