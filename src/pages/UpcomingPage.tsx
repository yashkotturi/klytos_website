import { Bell, FileText, KeyRound } from 'lucide-react'
import Seo from '@/components/layout/Seo'
import PageHeader from '@/components/ui/PageHeader'
import ProjectGrid from '@/components/project/ProjectGrid'
import EnquirySection from '@/components/forms/EnquirySection'
import { company, projectsByStatus, upcomingTeasers } from '@/data/projects'

const PERKS = [
  {
    icon: Bell,
    title: 'Hear first',
    text: 'We contact registered buyers before a launch is announced.',
  },
  {
    icon: FileText,
    title: 'Early plans',
    text: 'See floor plans and specifications as soon as they are final.',
  },
  {
    icon: KeyRound,
    title: 'First choice',
    text: 'Pick your floor and facing before the wider launch.',
  },
]

export default function UpcomingPage() {
  const upcoming = projectsByStatus('upcoming')
  const teaser = upcomingTeasers[0]?.teaser
  return (
    <>
      <Seo
        title="Upcoming projects"
        description={`Upcoming residential projects by ${company.name} in East Hyderabad. Register interest for first access to plans and pricing.`}
        path="/projects/upcoming"
      />
      <PageHeader
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects', to: '/projects' },
          { label: 'Upcoming' },
        ]}
        eyebrow="Upcoming"
        title={
          upcoming.length ? 'Coming soon from Klytos' : 'Our next building is on the drawing board'
        }
        intro={
          teaser || 'Register your interest and we will share plans and pricing with you first.'
        }
      />
      {upcoming.length > 0 ? (
        <section className="section" aria-label="Upcoming projects">
          <div className="container-site">
            <ProjectGrid items={upcoming} />
          </div>
        </section>
      ) : (
        <section className="section" aria-label="Why register">
          <ul className="container-site grid gap-6 md:grid-cols-3">
            {PERKS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-card shadow-soft rounded-2xl p-8">
                <Icon className="text-accent size-7" aria-hidden="true" />
                <h2 className="text-h3 mt-5">{title}</h2>
                <p className="text-muted mt-2">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <EnquirySection
        kind="interest"
        title="Register your interest"
        intro="Tell us what you are looking for. No spam, just a call when there is something that fits."
        projectName="Upcoming project"
      />
    </>
  )
}
