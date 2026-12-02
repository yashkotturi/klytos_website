/**
 * Marketing copy that isn't project data (trust points, philosophy, partner process…).
 * Edit freely; project facts belong in src/data/projects.json.
 */
import {
  BadgeCheck,
  Compass,
  Handshake,
  HardHat,
  Layers,
  ShieldCheck,
  Sparkles,
  Wind,
  FileCheck,
  LandPlot,
  Ruler,
  MapPin,
  Search,
  PenTool,
  KeyRound,
  type LucideIcon,
} from 'lucide-react'

export const trustPoints: { label: string; icon: LucideIcon }[] = [
  { label: 'GHMC-approved projects', icon: BadgeCheck },
  { label: '100% Vaastu', icon: Compass },
  { label: 'One flat per floor', icon: Layers },
  { label: 'Seismic-resistant RCC', icon: ShieldCheck },
]

export const principles: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: 'Commitment',
    text: 'We give a date and we keep it. Our engineers are on site, not just on paper.',
    icon: HardHat,
  },
  {
    title: 'Trust',
    text: 'Clear titles, approved plans and specifications written down before you sign.',
    icon: Handshake,
  },
  {
    title: 'Reliability',
    text: 'Branded fittings, ISI-standard materials and a team you can still call years later.',
    icon: ShieldCheck,
  },
  {
    title: 'Quality & safety',
    text: 'RCC-framed, seismic-resistant structures, checked at every slab and every pour.',
    icon: Sparkles,
  },
  {
    title: 'Light & ventilation',
    text: 'No common walls and openings on every side, so homes stay bright and breezy.',
    icon: Wind,
  },
  {
    title: '100% Vaastu',
    text: 'Entrances, kitchens and bedrooms placed by Vaastu from the very first sketch.',
    icon: Compass,
  },
]

export const partnerReasons: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: 'Engineer-led',
    text: 'Klytos was founded by engineers. We design, build and supervise in-house.',
    icon: HardHat,
  },
  {
    title: 'Approvals handled',
    text: 'GHMC permissions, structural design and documentation, managed end to end.',
    icon: FileCheck,
  },
  {
    title: 'A track record nearby',
    text: 'Completed buildings in RK Puram, Haripuri and Hayathnagar you can walk through.',
    icon: MapPin,
  },
  {
    title: 'Fair, written terms',
    text: 'Transparent sharing ratios and timelines, agreed in writing before work begins.',
    icon: Handshake,
  },
]

export const partnerSteps: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: 'Share your plot',
    text: 'Send us the location, size and a copy of the title documents.',
    icon: LandPlot,
  },
  {
    title: 'Site visit & feasibility',
    text: 'We visit, check zoning and approvals, and sketch what the plot can hold.',
    icon: Search,
  },
  {
    title: 'Agreement',
    text: 'We agree the development terms and your share of flats in writing.',
    icon: PenTool,
  },
  {
    title: 'Build & hand over',
    text: 'We build with regular updates and hand over your flats, finished and registered.',
    icon: KeyRound,
  },
]

export const partnerCriteria: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: 'Plot size',
    text: 'Plots that can hold a stilt + 4 or 5 floor building; we can also work with smaller adjoining plots together.',
    icon: Ruler,
  },
  {
    title: 'Location',
    text: 'Established residential colonies in East Hyderabad: Kothapet, LB Nagar, Nagole, Hayathnagar and nearby.',
    icon: MapPin,
  },
  {
    title: 'Clear title',
    text: 'Clean, marketable title with documents ready for legal verification.',
    icon: FileCheck,
  },
]
