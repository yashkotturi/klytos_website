import { ArrowRight, MapPin } from 'lucide-react'
import Img from '@/components/media/Img'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import StatusChip from '@/components/ui/StatusChip'
import { buttonClass } from '@/components/ui/Button'
import { STATUS_LABEL, type Project } from '@/data/projects'
import { imageAlt } from '@/lib/text'
import { PRIMARY_CTA } from './copy'

export const PROJECT_HERO_SIZES = '100vw'

export default function ProjectHero({ project: p }: { project: Project }) {
  return (
    <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-ink text-white md:min-h-[80vh]">
      {p.images.hero && (
        <Img
          src={p.images.hero}
          alt={imageAlt(p, p.images.hero)}
          sizes={PROJECT_HERO_SIZES}
          priority
          className="absolute inset-0 -z-10 block"
          imgClassName="size-full object-cover"
          objectPosition={p.images.heroPosition}
        />
      )}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/25"
        aria-hidden="true"
      />
      <div className="container-site pt-32 pb-14 md:pb-20">
        <Breadcrumbs
          invert
          items={[
            { label: 'Home', to: '/' },
            { label: 'Projects', to: '/projects' },
            { label: STATUS_LABEL[p.status], to: `/projects?status=${p.status}` },
            { label: p.name },
          ]}
        />
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            {p.images.logo && (
              <Img
                src={p.images.logo}
                alt={`${p.name} logo`}
                sizes="180px"
                className="mb-6 block w-40 overflow-hidden rounded-xl shadow-lift sm:w-44"
                imgClassName="w-full h-auto"
              />
            )}
            <StatusChip status={p.status} />
            <h1 className="mt-4 text-display text-white">{p.name}</h1>
            {p.tagline && (
              <p className="mt-3 font-display text-h3 text-white/90 italic">{p.tagline}</p>
            )}
            {(p.address || p.location) && (
              <p className="mt-5 flex items-start gap-2 text-white/80">
                <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
                {p.address ?? p.location}
              </p>
            )}
          </div>
          <a href="#enquire" className={`${buttonClass('light', 'lg')} self-start md:self-auto`}>
            {PRIMARY_CTA[p.status]} <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
