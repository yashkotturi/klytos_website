import type { ProjectStatus } from '@/data/projects'

export interface MapPin {
  id: string
  lat: number
  lng: number
  title: string
  status?: ProjectStatus
  /** Text for the popup under the title (e.g. status label or address) */
  subtitle?: string
  href?: string
  thumb?: string
  directions?: string
}

export const PIN_COLOURS: Record<ProjectStatus | 'office', string> = {
  current: '#1d6bb8',
  completed: '#2d7356',
  upcoming: '#9a5b12',
  office: '#3b2468',
}
