import { useState } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import Seo from '@/components/layout/Seo'
import Hero, { HERO_SIZES } from '@/components/home/Hero'
import Img from '@/components/media/Img'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import StatusChip from '@/components/ui/StatusChip'
import Tabs from '@/components/ui/Tabs'
import InstagramIcon from '@/components/ui/InstagramIcon'
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button'
import ProjectGrid from '@/components/project/ProjectGrid'
import { PortfolioMap } from '@/components/map/ProjectMaps'
import { principles, trustPoints } from '@/config/content'
import { SITE_URL, hero, instagramTiles, stats } from '@/config/site'
import {
  PROJECT_STATUSES,
  STATUS_LABEL,
  company,
  featuredProject,
  primaryArea,
  projectsByStatus,
  type ProjectStatus,
} from '@/data/projects'
import { fileSize, getImageInfo, srcSet } from '@/lib/assets'
import { imageAlt, telHref } from '@/lib/text'

function TrustStrip() {
  return (
    <section id="trust" aria-label="Why Klytos" className="border-line bg-card border-b">
      <ul className="container-site grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-4">
        {trustPoints.map(({ label, icon: Icon }) => (
          <li key={label} className="flex items-center gap-3">
            <span className="bg-brand-soft text-brand grid size-11 shrink-0 place-items-center rounded-full">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="text-ink text-sm font-medium md:text-[0.95rem]">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function FeaturedProject() {
  const p = featuredProject
  if (!p) return null
  const area = primaryArea(p)
  const facts = [
    p.configuration.bhk,
    p.configuration.floors,
    p.configuration.totalFlats && `${p.configuration.totalFlats} flats`,
    area && `${area.value} ${area.label.toLowerCase()}`,
  ].filter((f): f is string => Boolean(f))
  const brochureSize = fileSize(p.brochure)

  return (
    <section className="section" aria-labelledby="featured-title">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="bg-surface-alt shadow-lift aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[4/3] lg:aspect-[4/5]">
            {p.images.hero && (
              <Img
                src={p.images.hero}
                alt={imageAlt(p, p.images.hero)}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="block size-full"
                imgClassName="size-full object-cover"
                objectPosition={p.images.heroPosition}
              />
            )}
          </div>
        </Reveal>
        <Reveal delay={80}>
          <p className="eyebrow">Now building</p>
          <h2 id="featured-title" className="text-h1 mt-3">
            {p.name}
            {p.location && <span className="text-muted">, {p.location}</span>}
          </h2>
          {p.tagline && <p className="font-display text-h3 text-brand mt-3 italic">{p.tagline}</p>}
          {p.headline && <p className="text-lead text-muted mt-5">{p.headline}.</p>}
          {facts.length > 0 && (
            <ul className="border-line bg-line mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border">
              {facts.map((f) => (
                <li key={f} className="bg-card font-display text-ink p-5 text-lg">
                  {f}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={p.path} size="lg">
              View project <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            {p.brochure && (
              <ButtonAnchor
                href={p.brochure}
                download={p.brochure.split('/').pop()}
                variant="secondary"
                size="lg"
              >
                <Download className="size-4" aria-hidden="true" /> Download brochure
                {brochureSize && <span className="text-muted">({brochureSize})</span>}
              </ButtonAnchor>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Philosophy() {
  return (
    <section className="section bg-ink text-white" aria-labelledby="philosophy-title">
      <div className="container-site">
        <SectionHeading
          id="philosophy-title"
          eyebrow="Our philosophy"
          title="Built by engineers, for the people who live there"
          intro="Every Klytos home starts with the same handful of promises. They are simple, and we hold ourselves to them."
          invert
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map(({ title, text, icon: Icon }, i) => (
            <li key={title} className="bg-ink">
              <Reveal delay={i * 60} className="h-full p-8">
                <Icon className="text-accent-bright size-7" aria-hidden="true" />
                <h3 className="text-h3 mt-5 text-white">{title}</h3>
                <p className="mt-2 text-white/70">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Portfolio() {
  const [tab, setTab] = useState<ProjectStatus>('current')
  const options = PROJECT_STATUSES.map((s) => ({
    value: s,
    label: STATUS_LABEL[s],
    count: projectsByStatus(s).length,
  }))
  const items = projectsByStatus(tab)
  return (
    <section className="section" aria-labelledby="portfolio-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="portfolio-title"
            eyebrow="Portfolio"
            title="Homes we've built, and are building"
          />
          <Tabs
            idBase="portfolio"
            label="Filter projects by status"
            options={options}
            value={tab}
            onChange={setTab}
          />
        </div>
        <div
          id="portfolio-panel"
          role="tabpanel"
          aria-labelledby={`portfolio-tab-${tab}`}
          className="mt-12"
        >
          <ProjectGrid
            items={items}
            showUpcomingTeaser={tab === 'upcoming' && items.length === 0}
          />
        </div>
        <div className="mt-10 text-center">
          <ButtonLink to="/projects" variant="secondary">
            View all projects <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

function MapSection() {
  return (
    <section className="section bg-surface-alt" aria-labelledby="map-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="map-title"
            eyebrow="Where we build"
            title="Close to the metro, the highway and everyday life"
            intro="Our projects sit in established East Hyderabad neighbourhoods. Select a pin to see the project or get directions."
          />
          <ul className="flex flex-wrap gap-3" aria-label="Map legend">
            {PROJECT_STATUSES.filter((s) => projectsByStatus(s).length).map((s) => (
              <li key={s}>
                <StatusChip status={s} />
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12">
          <PortfolioMap className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]" />
        </div>
      </div>
    </section>
  )
}

function Numbers() {
  const visible = stats.filter((s) => s.value !== null)
  if (!visible.length) return null
  return (
    <section aria-label="Klytos in numbers" className="border-line bg-card border-y">
      <ul className="container-site flex flex-wrap justify-center gap-x-20 gap-y-10 py-16">
        {visible.map((s) => (
          <li key={s.label} className="text-center">
            <span className="font-display text-brand block text-[clamp(3rem,2rem+4vw,4.5rem)] leading-none">
              {s.value}
              {s.suffix}
            </span>
            <span className="text-muted mt-3 block text-sm tracking-wide uppercase">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function InstagramStrip() {
  if (!company.instagram) return null
  return (
    <section className="section pb-0 md:pb-0" aria-labelledby="insta-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            id="insta-title"
            eyebrow="On Instagram"
            title="From our sites, week by week"
          />
          <ButtonAnchor
            href={company.instagram}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="self-start sm:self-auto"
          >
            <InstagramIcon className="size-4" /> Follow @klytos.constructions
          </ButtonAnchor>
        </div>
        {instagramTiles.length > 0 && (
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {instagramTiles.map((t) => (
              <li key={t.file}>
                <a
                  href={company.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-surface-alt block aspect-square overflow-hidden rounded-xl"
                  aria-label={`${t.alt} (opens Instagram)`}
                >
                  <Img
                    src={`/instagram/${t.file}`}
                    alt=""
                    sizes="(min-width: 1024px) 190px, (min-width: 640px) 33vw, 50vw"
                    className="block size-full"
                    imgClassName="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

function CtaBand() {
  const phone = company.phones[0]
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="container-site">
        <div className="bg-brand relative overflow-hidden rounded-3xl px-6 py-14 text-white sm:px-12 md:py-20">
          <div
            aria-hidden="true"
            className="bg-accent-bright/25 absolute -top-24 -right-24 size-80 rounded-full blur-3xl"
          />
          <div className="relative max-w-2xl">
            <h2 id="cta-title" className="text-h1 text-white">
              Let's find the floor that feels like home.
            </h2>
            <p className="text-lead mt-4 text-white/80">
              Book a site visit, ask about pricing or just talk through what you need.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/contact#enquire" variant="light" size="lg">
                Enquire now <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              {phone && (
                <ButtonAnchor href={telHref(phone)} variant="outline-light" size="lg">
                  Call {phone}
                </ButtonAnchor>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  const heroImg = featuredProject?.images.hero
  const heroInfo = heroImg ? getImageInfo(heroImg) : undefined
  return (
    <>
      <Seo
        description={`${company.name}: ${hero.subline} GHMC-approved, 100% Vaastu homes in East Hyderabad.`}
        path="/"
        image={heroImg}
        preloadImage={
          heroInfo
            ? { srcSet: srcSet(heroInfo, 'avif'), sizes: HERO_SIZES, type: 'image/avif' }
            : undefined
        }
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: company.name,
          slogan: company.tagline,
          url: SITE_URL,
          logo: `${SITE_URL}/favicon.svg`,
          description: company.about,
          telephone: company.phones,
          ...(company.email ? { email: company.email } : {}),
          ...(company.office
            ? {
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: company.office,
                  addressLocality: 'Hyderabad',
                  addressRegion: 'Telangana',
                  postalCode: '500035',
                  addressCountry: 'IN',
                },
              }
            : {}),
          sameAs: company.instagram ? [company.instagram] : [],
        }}
      />
      <Hero />
      <TrustStrip />
      <FeaturedProject />
      <Philosophy />
      <Portfolio />
      <MapSection />
      <Numbers />
      <InstagramStrip />
      <CtaBand />
    </>
  )
}
