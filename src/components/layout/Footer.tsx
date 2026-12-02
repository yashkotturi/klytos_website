import { Link } from 'react-router-dom'
import { MapPin, MessageCircle, Phone, Mail } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import InstagramIcon from '@/components/ui/InstagramIcon'
import {
  PROJECT_STATUSES,
  STATUS_LABEL,
  company,
  disclaimer,
  projectsByStatus,
} from '@/data/projects'
import { telHref, whatsappHref } from '@/lib/text'

const QUICK_LINKS = [
  { label: 'About us', to: '/about' },
  { label: 'All projects', to: '/projects' },
  { label: 'Partner with us', to: '/partner-with-us' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy policy', to: '/privacy-policy' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink text-white/75" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Logo invert />
          <p className="mt-4 font-display text-lg text-white">{company.tagline}</p>
          {company.approvals && <p className="mt-2 text-sm">{company.approvals}</p>}
          {company.instagram && (
            <a
              href={company.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-white hover:text-accent-bright"
            >
              <InstagramIcon /> @klytos.constructions
              <span className="sr-only">(opens Instagram in a new tab)</span>
            </a>
          )}
        </div>

        <nav aria-label="Quick links" className="lg:col-span-2">
          <p className="text-xs font-semibold tracking-[0.18em] text-white uppercase">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Projects" className="lg:col-span-3">
          <p className="text-xs font-semibold tracking-[0.18em] text-white uppercase">Projects</p>
          <div className="mt-4 space-y-4 text-sm">
            {PROJECT_STATUSES.map((status) => {
              const items = projectsByStatus(status)
              return (
                <div key={status}>
                  <p className="text-white/50">{STATUS_LABEL[status]}</p>
                  <ul className="mt-1 space-y-1.5">
                    {items.map((p) => (
                      <li key={p.slug}>
                        <Link to={p.path} className="hover:text-white">
                          {p.displayName}
                        </Link>
                      </li>
                    ))}
                    {items.length === 0 && (
                      <li>
                        <Link to="/projects/upcoming" className="hover:text-white">
                          Register interest
                        </Link>
                      </li>
                    )}
                  </ul>
                </div>
              )
            })}
          </div>
        </nav>

        <div className="lg:col-span-3">
          <p className="text-xs font-semibold tracking-[0.18em] text-white uppercase">Contact</p>
          <ul className="mt-4 space-y-3 text-sm">
            {company.office && (
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <address className="not-italic">{company.office}</address>
              </li>
            )}
            {company.phones.map((phone) => (
              <li key={phone} className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <a href={telHref(phone)} className="hover:text-white">
                  {phone}
                </a>
              </li>
            ))}
            {company.whatsapp && (
              <li className="flex gap-3">
                <MessageCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <a
                  href={whatsappHref(company.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Chat on WhatsApp
                </a>
              </li>
            )}
            {company.email && (
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <a href={`mailto:${company.email}`} className="hover:text-white">
                  {company.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site space-y-3 py-8 text-xs leading-relaxed text-white/60">
          <p>{disclaimer}</p>
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
