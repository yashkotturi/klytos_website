import type { Project, ProjectStatus } from '@/data/projects'

export const PRIMARY_CTA: Record<ProjectStatus, string> = {
  current: 'Book a site visit',
  completed: 'Enquire about resale / similar homes',
  upcoming: 'Register interest',
}

export const ENQUIRY_TITLE: Record<ProjectStatus, (p: Project) => string> = {
  current: (p) => `Visit ${p.name} with us`,
  completed: (p) => `Interested in a home like ${p.name}?`,
  upcoming: (p) => `Be first to hear about ${p.name}`,
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)

/** 2–3 plain sentences written from the project data. Missing fields are simply skipped. */
export function overviewSentences(p: Project): string[] {
  const { bhk, floors, totalFlats, flatsPerFloor } = p.configuration
  // Headlines read "... @ Alkapuri Colony, Kothapet"; use that phrase as the place name.
  const place = p.headline?.split('@')[1]?.trim() || p.location
  const homes = [totalFlats, bhk].filter(Boolean).join(' ')
  const first =
    homes || floors
      ? `${p.name} brings ${homes ? `${homes} homes` : 'a small number of homes'}${place ? ` to ${place}` : ''}${
          floors ? `, set over ${lower(floors)}` : ''
        }.`
      : `${p.name} is a Klytos residential building${place ? ` in ${place}` : ''}.`

  const second =
    flatsPerFloor === '1'
      ? 'With just one flat on each floor, every home has open sides, cross-ventilation and no shared walls with a neighbour.'
      : flatsPerFloor
        ? `With only ${flatsPerFloor} flats on each floor, homes stay private, bright and well ventilated.`
        : undefined

  const third: Record<ProjectStatus, string> = {
    current:
      'Construction is under way, and you are welcome to visit the site and see the quality of work for yourself.',
    completed:
      'The building is complete. Ask us about resale availability, or about similar homes in our current projects.',
    upcoming: 'Plans are being finalised. Register your interest to see them before anyone else.',
  }

  return [first, second, third[p.status]].filter((s): s is string => Boolean(s))
}
