import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, DraftingCompass } from 'lucide-react'
import Seo from '@/components/layout/Seo'
import PageHeader from '@/components/ui/PageHeader'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import StatusChip from '@/components/ui/StatusChip'
import Img from '@/components/media/Img'
import { ButtonLink } from '@/components/ui/Button'
import { principles } from '@/config/content'
import { company, projectsByStatus, upcomingTeasers } from '@/data/projects'
import { imageAlt } from '@/lib/text'

export default function AboutPage() {
  // Oldest first: completed → current → upcoming. Add `completedYear` in JSON to show years.
  const timeline = [
    ...projectsByStatus('completed'),
    ...projectsByStatus('current'),
    ...projectsByStatus('upcoming'),
  ]
  const values = principles.filter((p) => company.values.includes(p.title))

  return (
    <>
      <Seo
        title="About us"
        description={`${company.name} is an engineer-led Hyderabad builder of GHMC-approved, Vaastu-compliant independent luxury apartments.`}
        path="/about"
      />
      <PageHeader
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        eyebrow="About Klytos"
        title={company.tagline}
      />

      <section className="section" aria-labelledby="story-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Our story</p>
            <h2 id="story-title" className="text-h2 mt-3">
              Started by engineers, measured by happy homeowners
            </h2>
          </div>
          <Reveal className="text-lead text-muted space-y-5 lg:col-span-7 lg:col-start-6">
            <p>{company.about}</p>
            <p>
              That is why we keep our buildings small. Fewer homes per floor means more light, more
              privacy and more attention from us on every detail, from the foundation to the final
              coat of paint.
            </p>
          </Reveal>
        </div>
      </section>

      {values.length > 0 && (
        <section className="section bg-ink text-white" aria-labelledby="values-title">
          <div className="container-site">
            <SectionHeading
              id="values-title"
              eyebrow="Core values"
              title="What we build on"
              invert
            />
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {values.map(({ title, text, icon: Icon }) => (
                <li key={title} className="rounded-2xl border border-white/10 p-8">
                  <Icon className="text-accent-bright size-7" aria-hidden="true" />
                  <h3 className="text-h3 mt-5 text-white">{title}</h3>
                  <p className="mt-2 text-white/70">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {(company.approvals || company.architects) && (
        <section className="section" aria-labelledby="credentials-title">
          <div className="container-site">
            <SectionHeading
              id="credentials-title"
              eyebrow="Credentials"
              title="Approved, designed and built properly"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {company.approvals && (
                <div className="bg-card shadow-soft flex gap-5 rounded-2xl p-8">
                  <BadgeCheck
                    className="text-status-completed size-8 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-h3">Approvals</h3>
                    <p className="text-muted mt-2">
                      {company.approvals}. Plans are sanctioned before construction starts, so your
                      home is ready for loans and registration.
                    </p>
                  </div>
                </div>
              )}
              {company.architects && (
                <div className="bg-card shadow-soft flex gap-5 rounded-2xl p-8">
                  <DraftingCompass className="text-accent size-8 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-h3">Architects</h3>
                    <p className="text-muted mt-2">
                      Our buildings are designed with{' '}
                      <strong className="text-ink">{company.architects.name}</strong>
                      {company.architects.address ? `, ${company.architects.address}` : ''}.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="section bg-surface-alt" aria-labelledby="timeline-title">
        <div className="container-site">
          <SectionHeading id="timeline-title" eyebrow="Our journey" title="Project by project" />
          <ol className="border-line relative mt-12 space-y-6 border-l pl-8 md:ml-4">
            {timeline.map((p) => (
              <li key={p.slug} className="relative">
                <span
                  className="border-surface-alt bg-brand absolute top-8 -left-[2.4rem] size-3 rounded-full border-2"
                  aria-hidden="true"
                />
                <Link
                  to={p.path}
                  className="group bg-card shadow-soft hover:shadow-lift flex flex-col gap-5 rounded-2xl p-4 transition-shadow sm:flex-row sm:items-center"
                >
                  {p.images.hero && (
                    <Img
                      src={p.images.hero}
                      alt={imageAlt(p, p.images.hero)}
                      sizes="(min-width: 640px) 160px, 100vw"
                      className="block aspect-[4/3] shrink-0 overflow-hidden rounded-xl sm:w-40"
                      imgClassName="size-full object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusChip status={p.status} />
                      {p.completedYear && (
                        <span className="text-muted text-sm">{p.completedYear}</span>
                      )}
                    </div>
                    <h3 className="text-h3 group-hover:text-brand mt-2">{p.displayName}</h3>
                    <p className="text-muted mt-1 text-sm">
                      {[p.configuration.bhk, p.configuration.floors].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <ArrowRight className="text-brand hidden size-5 sm:block" aria-hidden="true" />
                </Link>
              </li>
            ))}
            {projectsByStatus('upcoming').length === 0 && (
              <li className="relative">
                <span
                  className="border-surface-alt bg-status-upcoming absolute top-6 -left-[2.4rem] size-3 rounded-full border-2"
                  aria-hidden="true"
                />
                <Link
                  to="/projects/upcoming"
                  className="border-ink/20 text-muted hover:border-brand block rounded-2xl border border-dashed p-6"
                >
                  <span className="font-display text-ink text-lg">Next: coming soon</span>
                  <span className="mt-1 block">{upcomingTeasers[0]?.teaser}</span>
                </Link>
              </li>
            )}
          </ol>
          <div className="mt-12">
            <ButtonLink to="/contact#enquire">
              Talk to us <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
