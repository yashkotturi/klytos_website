import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Seo from '@/components/layout/Seo'
import PageHeader from '@/components/ui/PageHeader'
import Tabs from '@/components/ui/Tabs'
import ProjectGrid from '@/components/project/ProjectGrid'
import { PortfolioMap } from '@/components/map/ProjectMaps'
import SectionHeading from '@/components/ui/SectionHeading'
import { SITE_URL } from '@/config/site'
import {
  PROJECT_STATUSES,
  STATUS_LABEL,
  company,
  projects,
  projectsByStatus,
  type ProjectStatus,
} from '@/data/projects'
import { useHydrated } from '@/lib/useHydrated'
import NotFoundPage from './NotFoundPage'

type Filter = 'all' | ProjectStatus

const isStatus = (v: string | null | undefined): v is ProjectStatus =>
  !!v && (PROJECT_STATUSES as readonly string[]).includes(v)

/**
 * /projects (filter synced to ?status=) and the pre-rendered /projects/current, /projects/completed.
 */
export default function ProjectsPage() {
  const params = useParams()
  const [search, setSearch] = useSearchParams()
  const navigate = useNavigate()
  const hydrated = useHydrated()

  if (params.status !== undefined && !isStatus(params.status)) return <NotFoundPage />

  const query = search.get('status')
  const filter: Filter = isStatus(params.status)
    ? params.status
    : hydrated && isStatus(query)
      ? query
      : 'all'

  const setFilter = (f: Filter) => {
    if (params.status) {
      navigate(f === 'all' ? '/projects' : `/projects?status=${f}`)
      return
    }
    setSearch(f === 'all' ? {} : { status: f }, { replace: true, preventScrollReset: true })
  }

  const items = filter === 'all' ? projects : projectsByStatus(filter)
  const options: { value: Filter; label: string; count: number }[] = [
    { value: 'all', label: 'All', count: projects.length },
    ...PROJECT_STATUSES.map((s) => ({
      value: s,
      label: STATUS_LABEL[s],
      count: projectsByStatus(s).length,
    })),
  ]
  const path = params.status ? `/projects/${params.status}` : '/projects'
  const heading = filter === 'all' ? 'Our projects' : `${STATUS_LABEL[filter]} projects`

  return (
    <>
      <Seo
        title={heading}
        description={`${heading} by ${company.name}: independent luxury apartments in Kothapet, Alkapuri and Hayathnagar, Hyderabad.`}
        path={path}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: items.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${SITE_URL}${p.path}`,
            name: p.displayName,
          })),
        }}
      />
      <PageHeader
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
        eyebrow="Portfolio"
        title={heading}
        intro="Every Klytos building is small by design: a handful of homes, most with a whole floor to themselves."
      />
      <section className="section pt-12 md:pt-16" aria-label="Project list">
        <div className="container-site">
          <Tabs
            idBase="projects"
            label="Filter projects by status"
            options={options}
            value={filter}
            onChange={setFilter}
          />
          <div
            id="projects-panel"
            role="tabpanel"
            aria-labelledby={`projects-tab-${filter}`}
            className="mt-10"
          >
            <ProjectGrid
              items={items}
              showUpcomingTeaser={
                (filter === 'all' || filter === 'upcoming') &&
                projectsByStatus('upcoming').length === 0
              }
            />
          </div>
        </div>
      </section>
      <section className="section bg-surface-alt" aria-labelledby="projects-map-title">
        <div className="container-site">
          <SectionHeading
            id="projects-map-title"
            eyebrow="Map"
            title="All our projects at a glance"
          />
          <div className="mt-10">
            <PortfolioMap className="aspect-[4/5] sm:aspect-[16/9]" />
          </div>
        </div>
      </section>
    </>
  )
}
