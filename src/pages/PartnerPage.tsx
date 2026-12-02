import Seo from '@/components/layout/Seo'
import PageHeader from '@/components/ui/PageHeader'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import EnquirySection from '@/components/forms/EnquirySection'
import { partnerCriteria, partnerReasons, partnerSteps } from '@/config/content'
import { company } from '@/data/projects'
import { buttonClass } from '@/components/ui/Button'

export default function PartnerPage() {
  return (
    <>
      <Seo
        title="Partner with us: joint development"
        description={`Own a plot in East Hyderabad? Develop it with ${company.name} through a joint development agreement. Engineer-led, GHMC-approved, transparent terms.`}
        path="/partner-with-us"
      />
      <PageHeader
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Partner with us' }]}
        eyebrow="For landowners"
        title="Turn your plot into a building your family is proud of"
        intro="Through a joint development agreement, you contribute the land and we handle design, approvals and construction. You receive finished, registered homes in return."
      >
        <a href="#partner-form" className={`${buttonClass('primary', 'lg')} mt-8`}>
          Share your plot details
        </a>
      </PageHeader>

      <section className="section" aria-labelledby="why-title">
        <div className="container-site">
          <SectionHeading id="why-title" eyebrow="Why Klytos" title="A builder you can hand your land to" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {partnerReasons.map(({ title, text, icon: Icon }, i) => (
              <li key={title}>
                <Reveal delay={i * 60} className="h-full rounded-2xl bg-card p-7 shadow-soft">
                  <Icon className="size-7 text-accent" aria-hidden="true" />
                  <h3 className="mt-5 text-h3">{title}</h3>
                  <p className="mt-2 text-muted">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-ink text-white" aria-labelledby="process-title">
        <div className="container-site">
          <SectionHeading id="process-title" eyebrow="The process" title="Four clear steps" invert />
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {partnerSteps.map(({ title, text, icon: Icon }, i) => (
              <li key={title} className="relative rounded-2xl border border-white/10 p-7">
                <span className="font-display text-5xl text-white/15" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <Icon className="mt-4 size-6 text-accent-bright" aria-hidden="true" />
                <h3 className="mt-4 text-h3 text-white">
                  <span className="sr-only">Step {i + 1}: </span>
                  {title}
                </h3>
                <p className="mt-2 text-white/70">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="criteria-title">
        <div className="container-site">
          <SectionHeading
            id="criteria-title"
            eyebrow="What we look for"
            title="Is your plot a good fit?"
            intro="Not sure? Send the details anyway. We are happy to take a look and give you an honest answer."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {partnerCriteria.map(({ title, text, icon: Icon }) => (
              <li key={title} className="flex gap-5 rounded-2xl border border-line bg-card p-7">
                <Icon className="size-7 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <h3 className="text-h3">{title}</h3>
                  <p className="mt-2 text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquirySection
        id="partner-form"
        kind="partner"
        title="Tell us about your plot"
        intro="We'll review the details and come back to you with a first view on feasibility."
        submitLabel="Send plot details"
      />
    </>
  )
}
