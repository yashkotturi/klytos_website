import type { ReactNode } from 'react'
import Breadcrumbs, { type Crumb } from './Breadcrumbs'

/** Header band for pages without a full-bleed hero. Leaves room for the fixed nav. */
export default function PageHeader({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  crumbs?: Crumb[]
  children?: ReactNode
}) {
  return (
    <header className="border-b border-line bg-surface-alt pt-32 pb-14 md:pt-40 md:pb-20">
      <div className="container-site">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <p className="eyebrow mt-6">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-h1">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lead text-muted">{intro}</p>}
        {children}
      </div>
    </header>
  )
}
