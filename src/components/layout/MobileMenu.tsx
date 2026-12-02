import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Phone, X } from 'lucide-react'
import { m } from 'framer-motion'
import Logo from '@/components/ui/Logo'
import StatusChip from '@/components/ui/StatusChip'
import { buttonClass } from '@/components/ui/Button'
import { PROJECT_STATUSES, STATUS_LABEL, company, projectsByStatus } from '@/data/projects'
import { telHref } from '@/lib/text'
import { NAV_LINKS } from './nav'

/** Full-screen mobile menu with a Projects accordion grouped by status. */
export default function MobileMenu({ id, onClose }: { id: string; onClose: () => void }) {
  const [projectsOpen, setProjectsOpen] = useState(false)
  const phone = company.phones[0]

  return (
    <m.div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-surface lg:hidden"
    >
      <div className="container-site flex h-18 shrink-0 items-center justify-between">
        <Link to="/" onClick={onClose} aria-label={`${company.name} home`}>
          <Logo />
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-ink/5"
          aria-label="Close menu"
          autoFocus
        >
          <X className="size-6" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile" className="container-site flex-1 pt-4 pb-10">
        <ul className="divide-y divide-line border-y border-line">
          {NAV_LINKS.map((link) =>
            'mega' in link ? (
              <li key={link.to}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-4 font-display text-2xl"
                  aria-expanded={projectsOpen}
                  aria-controls="mobile-projects"
                  onClick={() => setProjectsOpen((v) => !v)}
                >
                  Projects
                  <ChevronDown
                    className={`size-5 transition-transform ${projectsOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <div id="mobile-projects" hidden={!projectsOpen} className="pb-4">
                  {PROJECT_STATUSES.map((status) => {
                    const items = projectsByStatus(status)
                    return (
                      <div key={status} className="mt-3">
                        <p className="eyebrow">{STATUS_LABEL[status]}</p>
                        <ul className="mt-2 space-y-1">
                          {items.map((p) => (
                            <li key={p.slug}>
                              <Link
                                to={p.path}
                                onClick={onClose}
                                className="flex items-center justify-between gap-3 rounded-lg py-2"
                              >
                                <span>
                                  {p.name}, {p.location}
                                </span>
                                <StatusChip status={p.status} />
                              </Link>
                            </li>
                          ))}
                          {status === 'upcoming' && items.length === 0 && (
                            <li>
                              <Link
                                to="/projects/upcoming"
                                onClick={onClose}
                                className="block py-2 text-muted"
                              >
                                Register interest in upcoming projects
                              </Link>
                            </li>
                          )}
                        </ul>
                      </div>
                    )
                  })}
                  <Link
                    to="/projects"
                    onClick={onClose}
                    className="mt-4 inline-block font-medium text-brand"
                  >
                    View all projects
                  </Link>
                </div>
              </li>
            ) : (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end
                  onClick={onClose}
                  className={({ isActive }) =>
                    `block py-4 font-display text-2xl ${isActive ? 'text-brand' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ),
          )}
        </ul>
        <div className="mt-8 flex flex-col gap-3">
          <Link to="/contact#enquire" onClick={onClose} className={buttonClass('primary', 'lg')}>
            Enquire
          </Link>
          {phone && (
            <a href={telHref(phone)} className={buttonClass('secondary', 'lg')}>
              <Phone className="size-4" aria-hidden="true" /> {phone}
            </a>
          )}
        </div>
      </nav>
    </m.div>
  )
}
