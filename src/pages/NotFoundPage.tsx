import { ArrowRight } from 'lucide-react'
import Seo from '@/components/layout/Seo'
import { ButtonLink } from '@/components/ui/Button'
import ProjectGrid from '@/components/project/ProjectGrid'
import { projects } from '@/data/projects'

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found" description="The page you were looking for could not be found." path="/404" noindex />
      <section className="section pt-36 md:pt-44">
        <div className="container-site">
          <p className="eyebrow">404</p>
          <h1 className="mt-3 max-w-2xl text-h1">We couldn't find that page.</h1>
          <p className="mt-5 max-w-xl text-lead text-muted">
            It may have moved, or the link may be mistyped. Here are our projects instead.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/">
              Go to the home page <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/contact" variant="secondary">
              Contact us
            </ButtonLink>
          </div>
          <div className="mt-16">
            <ProjectGrid items={projects.slice(0, 3)} />
          </div>
        </div>
      </section>
    </>
  )
}
