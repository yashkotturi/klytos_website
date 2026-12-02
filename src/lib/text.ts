import type { Project } from '@/data/projects'

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

export const whatsappHref = (number: string, message?: string) =>
  `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`

const titleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** "/projects/parkview-hayathnagar/floor-plan-typical.jpg" → "Typical floor plan" */
export function floorPlanLabel(src: string, index: number, total: number): string {
  const file =
    src
      .split('/')
      .pop()
      ?.replace(/\.\w+$/, '') ?? ''
  const rest = file
    .replace(/^floor-plans?-?/, '')
    .replace(/-/g, ' ')
    .trim()
  if (rest) return `${titleCase(rest)} floor plan`
  return total > 1 ? `Floor plan ${index + 1}` : 'Floor plans'
}

const ROLE_LABELS: [RegExp, string][] = [
  [/elevation/, 'front elevation'],
  [/interior/, 'interior'],
  [/lifestyle/, 'lifestyle view'],
  [/location-map/, 'location map'],
  [/floor-plan/, 'floor plan'],
  [/logo/, 'project logo'],
]

/** Alt text built from project name + image role. */
export function imageAlt(project: Pick<Project, 'displayName' | 'status'>, src: string): string {
  const file = src.split('/').pop() ?? ''
  const role = ROLE_LABELS.find(([re]) => re.test(file))?.[1] ?? 'view'
  const impression =
    project.status !== 'completed' && /elevation|interior|lifestyle/.test(role)
      ? " (artist's impression)"
      : ''
  return `${project.displayName}, ${role}${impression}`
}
