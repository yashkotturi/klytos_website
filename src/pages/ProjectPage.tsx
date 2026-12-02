import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Seo from '@/components/layout/Seo'
import BrochureViewer from '@/components/media/BrochureViewer'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import EnquirySection from '@/components/forms/EnquirySection'
import ProjectHero, { PROJECT_HERO_SIZES } from '@/components/project/ProjectHero'
import QuickFacts from '@/components/project/QuickFacts'
import FloorPlans from '@/components/project/FloorPlans'
import Specifications from '@/components/project/Specifications'
import Gallery from '@/components/project/Gallery'
import LocationSection from '@/components/project/LocationSection'
import ConstructionProgress from '@/components/project/ConstructionProgress'
import { featureIcon } from '@/components/project/featureIcon'
import { ENQUIRY_TITLE, PRIMARY_CTA, overviewSentences } from '@/components/project/copy'
import { SITE_URL } from '@/config/site'
import {
  STATUS_LABEL,
  company,
  disclaimer,
  getAdjacentProjects,
  getProject,
  type Project,
} from '@/data/projects'
import { getImageInfo, srcSet, variantUrl } from '@/lib/assets'
import NotFoundPage from './NotFoundPage'

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = 'plain',
}: {
  id: string
  eyebrow: string
  title: string
  intro?: string
  children: ReactNode
  tone?: 'plain' | 'alt'
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`section scroll-mt-16 ${tone === 'alt' ? 'bg-surface-alt' : ''}`}
    >
      <div className="container-site">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} intro={intro} />
        <Reveal className="mt-12">{children}</Reveal>
      </div>
    </section>
  )
}

function projectJsonLd(p: Project) {
  const url = `${SITE_URL}${p.path}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': ['Residence', 'Place'],
      '@id': `${url}#residence`,
      name: p.displayName,
      description: p.headline ?? p.tagline,
      url,
      ...(p.images.hero ? { image: `${SITE_URL}${variantUrl(p.images.hero, 1200)}` } : {}),
      ...(p.address
        ? {
            address: {
              '@type': 'PostalAddress',
              streetAddress: p.address,
              addressLocality: 'Hyderabad',
              addressRegion: 'Telangana',
              addressCountry: 'IN',
            },
          }
        : {}),
      ...(p.coordinates
        ? {
            geo: {
              '@type': 'GeoCoordinates',
              latitude: p.coordinates.lat,
              longitude: p.coordinates.lng,
            },
          }
        : {}),
      ...(p.amenities.length
        ? {
            amenityFeature: p.amenities.map((a) => ({
              '@type': 'LocationFeatureSpecification',
              name: a,
              value: true,
            })),
          }
        : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { name: 'Home', path: '' },
        { name: 'Projects', path: '/projects' },
        { name: STATUS_LABEL[p.status], path: `/projects/${p.status}` },
        { name: p.name, path: p.path },
      ].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: `${SITE_URL}${c.path || '/'}`,
      })),
    },
  ]
}

export default function ProjectPage() {
  const { status, slug } = useParams()
  const p = getProject(status, slug)
  if (!p) return <NotFoundPage />

  const { prev, next } = getAdjacentProjects(p)
  const heroInfo = p.images.hero ? getImageInfo(p.images.hero) : undefined
  const description =
    [p.headline, p.tagline].filter(Boolean).join('. ') || `${p.displayName} by ${company.name}.`

  return (
    <>
      <Seo
        title={p.displayName}
        description={`${description}. ${STATUS_LABEL[p.status]} project by ${company.name}.`}
        path={p.path}
        image={p.images.hero}
        imageAlt={`${p.displayName} elevation`}
        jsonLd={projectJsonLd(p)}
        preloadImage={
          heroInfo
            ? { srcSet: srcSet(heroInfo, 'avif'), sizes: PROJECT_HERO_SIZES, type: 'image/avif' }
            : undefined
        }
      />
      <ProjectHero project={p} />
      <QuickFacts project={p} />

      {/* Overview */}
      <section aria-labelledby="overview-title" className="section">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Overview</p>
            <h2 id="overview-title" className="text-h2 mt-3">
              {p.headline ?? p.displayName}
            </h2>
          </div>
          <div className="text-lead text-muted space-y-5 lg:col-span-6 lg:col-start-7">
            {overviewSentences(p).map((s) => (
              <p key={s}>{s}</p>
            ))}
          </div>
        </div>
      </section>

      {p.amenities.length > 0 && (
        <Section
          id="amenities"
          eyebrow="Amenities & features"
          title="Thoughtful in every detail"
          tone="alt"
        >
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.amenities.map((a) => {
              const Icon = featureIcon(a)
              return (
                <li key={a} className="bg-card shadow-soft flex items-center gap-4 rounded-2xl p-5">
                  <span className="bg-brand-soft text-brand grid size-11 shrink-0 place-items-center rounded-full">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-ink">{a}</span>
                </li>
              )
            })}
          </ul>
        </Section>
      )}

      {(p.images.floorPlans.length > 0 || p.areaStatement.length > 0) && (
        <Section
          id="floor-plans"
          eyebrow="Floor plans"
          title="Plans and areas"
          intro="Select a plan to zoom in. Areas are as per the approved brochure."
        >
          <FloorPlans project={p} />
        </Section>
      )}

      {p.specifications.length > 0 && (
        <Section
          id="specifications"
          eyebrow="Specifications"
          title="What goes into your home"
          tone="alt"
        >
          <Specifications items={p.specifications} />
        </Section>
      )}

      {p.images.gallery.length > 0 && (
        <Section id="gallery" eyebrow="Gallery" title={`A closer look at ${p.name}`}>
          <Gallery project={p} />
        </Section>
      )}

      {(p.coordinates || p.locationHighlights.length > 0 || p.images.locationMap) && (
        <Section id="location" eyebrow="Location" title="Everything close at hand" tone="alt">
          <LocationSection project={p} />
        </Section>
      )}

      {p.brochure && (
        <Section id="brochure" eyebrow="Brochure" title="Take the details with you">
          <BrochureViewer src={p.brochure} title={`${p.name} brochure`} cover={p.images.hero} />
        </Section>
      )}

      {p.status === 'current' && p.constructionProgress.length > 0 && (
        <Section
          id="progress"
          eyebrow="Construction progress"
          title="How the build is going"
          tone="alt"
        >
          <ConstructionProgress project={p} />
        </Section>
      )}

      <EnquirySection
        title={ENQUIRY_TITLE[p.status](p)}
        intro="Leave your number and we'll call you back to answer questions or fix a time to visit."
        projectName={p.displayName}
        kind={p.status === 'upcoming' ? 'interest' : 'enquiry'}
        submitLabel={PRIMARY_CTA[p.status]}
      />

      <footer className="border-line bg-surface border-t">
        <div className="container-site py-10">
          <p className="text-muted max-w-4xl text-xs leading-relaxed">{disclaimer}</p>
          {(prev || next) && (
            <nav aria-label="More projects" className="mt-8 grid gap-4 sm:grid-cols-2">
              {prev && (
                <Link
                  to={prev.path}
                  className="group border-line bg-card hover:border-brand flex items-center gap-3 rounded-2xl border p-5"
                >
                  <ArrowLeft
                    className="text-brand size-5 transition-transform group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="text-muted block text-xs uppercase">Previous project</span>
                    <span className="font-display text-lg">{prev.displayName}</span>
                  </span>
                </Link>
              )}
              {next && (
                <Link
                  to={next.path}
                  className="group border-line bg-card hover:border-brand flex items-center justify-end gap-3 rounded-2xl border p-5 text-right sm:col-start-2"
                >
                  <span>
                    <span className="text-muted block text-xs uppercase">Next project</span>
                    <span className="font-display text-lg">{next.displayName}</span>
                  </span>
                  <ArrowRight
                    className="text-brand size-5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              )}
            </nav>
          )}
        </div>
      </footer>
    </>
  )
}
