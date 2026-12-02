import {
  BadgeCheck,
  BatteryCharging,
  Building2,
  Car,
  Cctv,
  CircleCheck,
  Compass,
  DoorOpen,
  Droplets,
  Gem,
  Layers,
  MapPin,
  PlugZap,
  ShieldCheck,
  TrainFront,
  Wind,
  Zap,
  type LucideIcon,
} from 'lucide-react'

/** Maps an amenity phrase from projects.json to a Lucide icon. First match wins. */
const RULES: [RegExp, LucideIcon][] = [
  [/cctv|surveillance|security/i, Cctv],
  [/ev charging/i, PlugZap],
  [/generator|power backup|backup/i, BatteryCharging],
  [/transformer|3-phase|three-phase|power supply/i, Zap],
  [/rain ?water|municipal water|water/i, Droplets],
  [/parking|car/i, Car],
  [/vaastu|vastu/i, Compass],
  [/ventilation|common walls/i, Wind],
  [/door|entry/i, DoorOpen],
  [/metro|drive|highway|bus/i, TrainFront],
  [/location/i, MapPin],
  [/approved|ghmc|hmda|rera/i, BadgeCheck],
  [/quality|construction|seismic|rcc/i, ShieldCheck],
  [/flat per floor|per floor|floors?/i, Layers],
  [/luxury|premium/i, Gem],
  [/flats?|apartments?|bhk/i, Building2],
]

export function featureIcon(phrase: string): LucideIcon {
  return RULES.find(([re]) => re.test(phrase))?.[1] ?? CircleCheck
}
