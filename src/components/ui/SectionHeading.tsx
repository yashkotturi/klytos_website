import type { ReactNode } from 'react'

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  id,
  invert = false,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  id?: string
  invert?: boolean
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && <p className={`eyebrow ${invert ? '!text-accent-bright' : ''}`}>{eyebrow}</p>}
      <h2 id={id} className={`text-h2 mt-3 ${invert ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {intro && (
        <p className={`text-lead mt-4 ${invert ? 'text-white/75' : 'text-muted'}`}>{intro}</p>
      )}
    </div>
  )
}
