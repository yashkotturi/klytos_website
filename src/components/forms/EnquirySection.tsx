import type { ReactNode } from 'react'
import { Phone } from 'lucide-react'
import { company } from '@/data/projects'
import { telHref } from '@/lib/text'
import LeadForm, { type LeadFormKind } from './LeadForm'

/** Form block with a short pitch and phone numbers beside it. Anchored at #enquire. */
export default function EnquirySection({
  title,
  intro,
  kind = 'enquiry',
  projectName,
  submitLabel,
  id = 'enquire',
  tone = 'alt',
}: {
  title: ReactNode
  intro?: ReactNode
  kind?: LeadFormKind
  projectName?: string
  submitLabel?: string
  id?: string
  tone?: 'alt' | 'plain'
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`section scroll-mt-20 ${tone === 'alt' ? 'bg-surface-alt' : ''}`}
    >
      <div className="container-site grid gap-12 lg:grid-cols-12 [&>*]:min-w-0">
        <div className="lg:col-span-5">
          <p className="eyebrow">Get in touch</p>
          <h2 id={`${id}-title`} className="text-h2 mt-3">
            {title}
          </h2>
          {intro && <p className="text-lead text-muted mt-4">{intro}</p>}
          {company.phones.length > 0 && (
            <div className="mt-8">
              <p className="text-ink text-sm font-medium">Or call us</p>
              <ul className="mt-3 space-y-2">
                {company.phones.map((p) => (
                  <li key={p}>
                    <a
                      href={telHref(p)}
                      className="text-ink hover:text-brand inline-flex items-center gap-2 text-lg"
                    >
                      <Phone className="text-accent size-4" aria-hidden="true" /> {p}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="bg-card shadow-soft rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <LeadForm kind={kind} projectName={projectName} submitLabel={submitLabel} />
        </div>
      </div>
    </section>
  )
}
