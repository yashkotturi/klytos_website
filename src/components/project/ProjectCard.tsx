import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import Img from '@/components/media/Img'
import StatusChip from '@/components/ui/StatusChip'
import { primaryArea, type Project } from '@/data/projects'
import { imageAlt } from '@/lib/text'

export default function ProjectCard({
  project,
  headingLevel = 3,
}: {
  project: Project
  headingLevel?: 2 | 3
}) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  const area = primaryArea(project)
  return (
    <article className="group bg-card shadow-soft hover:shadow-lift relative flex flex-col overflow-hidden rounded-2xl transition-shadow duration-300">
      <div className="bg-surface-alt relative aspect-[4/3] overflow-hidden">
        {project.images.hero && (
          <Img
            src={project.images.hero}
            alt={imageAlt(project, project.images.hero)}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="block size-full"
            imgClassName="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            objectPosition={project.images.heroPosition}
          />
        )}
        <StatusChip status={project.status} className="shadow-soft absolute top-4 left-4" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <H className="text-h3">
          <Link
            to={project.path}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {project.name}
          </Link>
        </H>
        {project.location && (
          <p className="text-muted mt-1 flex items-center gap-1.5 text-sm">
            <MapPin className="size-3.5" aria-hidden="true" /> {project.location}
          </p>
        )}
        <div className="border-line mt-5 flex items-end justify-between gap-4 border-t pt-4 text-sm">
          <p className="text-ink-soft">
            {[project.configuration.bhk, area?.value].filter(Boolean).join(' · ')}
          </p>
          <ArrowUpRight
            className="text-brand size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
      {/* Keyboard focus ring for the stretched link */}
      <span className="ring-accent pointer-events-none absolute inset-0 rounded-2xl ring-offset-2 group-has-[a:focus-visible]:ring-2" />
    </article>
  )
}
