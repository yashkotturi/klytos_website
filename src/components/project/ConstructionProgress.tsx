import Img from '@/components/media/Img'
import type { Project } from '@/data/projects'

/**
 * Timeline of dated updates. Fill `constructionProgress` in projects.json as:
 * [{ "date": "2026-11", "title": "Slab 3 of 5 complete", "text": "…", "images": ["/projects/<slug>/progress-1.jpg"] }]
 */
export default function ConstructionProgress({ project: p }: { project: Project }) {
  if (p.status !== 'current' || !p.constructionProgress.length) return null
  return (
    <ol className="relative space-y-10 border-l border-line pl-8">
      {p.constructionProgress.map((u) => (
        <li key={`${u.date}-${u.title}`} className="relative">
          <span
            className="absolute top-1.5 -left-[2.4rem] size-3 rounded-full border-2 border-surface bg-accent"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-accent">
            <time dateTime={u.date}>{u.date}</time>
          </p>
          <h3 className="mt-1 text-h3">{u.title}</h3>
          {u.text && <p className="mt-2 max-w-2xl text-muted">{u.text}</p>}
          {u.images.length > 0 && (
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {u.images.map((src) => (
                <li key={src} className="aspect-[4/3] overflow-hidden rounded-xl bg-surface-alt">
                  <Img
                    src={src}
                    alt={`${p.displayName} construction progress, ${u.date}`}
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="block size-full"
                    imgClassName="size-full object-cover"
                  />
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
}
