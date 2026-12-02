import { ArrowDown, ArrowRight } from 'lucide-react'
import Img from '@/components/media/Img'
import { ButtonLink } from '@/components/ui/Button'
import { hero } from '@/config/site'
import { featuredProject } from '@/data/projects'
import { imageAlt } from '@/lib/text'

export const HERO_SIZES = '100vw'

export default function Hero() {
  const p = featuredProject
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
      {p?.images.hero && (
        <Img
          src={p.images.hero}
          alt={imageAlt(p, p.images.hero)}
          sizes={HERO_SIZES}
          priority
          className="absolute inset-0 -z-10 block"
          imgClassName="size-full object-cover"
          objectPosition={p.images.heroPosition}
        />
      )}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/20"
        aria-hidden="true"
      />
      <div className="container-site pt-32 pb-20 md:pb-28">
        <p className="eyebrow !text-accent-bright">Klytos Constructions · Hyderabad</p>
        <h1 className="mt-4 max-w-4xl text-display text-white">{hero.headline}</h1>
        <p className="mt-6 max-w-2xl text-lead text-white/85">{hero.subline}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          {p && (
            <ButtonLink to={p.path} variant="light" size="lg">
              Explore {p.name} <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          )}
          <ButtonLink to="/projects" variant="outline-light" size="lg">
            View all projects
          </ButtonLink>
        </div>
      </div>
      <a
        href="#trust"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs tracking-widest text-white/70 uppercase hover:text-white md:flex"
      >
        Scroll
        <ArrowDown className="size-4 motion-safe:animate-bounce" aria-hidden="true" />
      </a>
    </section>
  )
}
