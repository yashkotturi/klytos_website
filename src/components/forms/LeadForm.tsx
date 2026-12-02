import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck, CircleAlert, LoaderCircle, MessageCircle } from 'lucide-react'
import { Button, ButtonAnchor } from '@/components/ui/Button'
import { company, projects } from '@/data/projects'
import { PHONE_PATTERN, submitLead } from '@/lib/forms'
import { whatsappHref } from '@/lib/text'
import { SelectField, TextArea, TextField } from './Field'

export type LeadFormKind = 'enquiry' | 'partner' | 'interest'

const SUBJECTS: Record<LeadFormKind, string> = {
  enquiry: 'New enquiry',
  partner: 'Landowner / joint development enquiry',
  interest: 'Upcoming project: registered interest',
}

const GENERAL = 'General enquiry'

type Status =
  | { state: 'idle' }
  | { state: 'sending' }
  | { state: 'sent'; via: 'email' | 'whatsapp' }
  | { state: 'error'; message: string }

/**
 * One form component for every lead type. Posts to Web3Forms (or WhatsApp when no key is set),
 * always with a WhatsApp click-to-chat fallback underneath.
 */
export default function LeadForm({
  kind = 'enquiry',
  projectName,
  submitLabel,
}: {
  kind?: LeadFormKind
  /** Prefills the project selector (enquiry) or is sent as context. */
  projectName?: string
  submitLabel?: string
}) {
  const [status, setStatus] = useState<Status>({ state: 'idle' })

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('botcheck')) return // honeypot
    data.delete('botcheck')
    const fields: Record<string, string> = {}
    data.forEach((v, k) => {
      if (typeof v === 'string') fields[k] = v.trim()
    })
    if (projectName && kind !== 'enquiry') fields.Project = projectName
    fields.Page = window.location.pathname
    setStatus({ state: 'sending' })
    const subject =
      fields.Project && kind === 'enquiry' ? `${SUBJECTS[kind]}: ${fields.Project}` : SUBJECTS[kind]
    const result = await submitLead(subject, fields)
    if (result.ok) {
      setStatus({ state: 'sent', via: result.via })
      form.reset()
    } else {
      setStatus({ state: 'error', message: result.message })
    }
  }

  const waMessage = projectName
    ? `Hi ${company.name}, I'm interested in ${projectName}.`
    : `Hi ${company.name}, I'd like to know more.`
  const projectOptions = [GENERAL, ...projects.map((p) => p.displayName)]

  return (
    <div>
      <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
        <TextField label="Name" name="Name" required autoComplete="name" />
        <TextField
          label="Phone"
          name="Phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          pattern={PHONE_PATTERN}
          placeholder="+91 98xxx xxxxx"
        />
        <TextField
          label="Email"
          name="Email"
          type="email"
          autoComplete="email"
          className="sm:col-span-2"
        />

        {kind === 'enquiry' && (
          <SelectField
            label="Project"
            name="Project"
            options={projectOptions}
            defaultValue={
              projectOptions.find((o) => projectName && o.startsWith(projectName)) ?? GENERAL
            }
            className="sm:col-span-2"
          />
        )}

        {kind === 'partner' && (
          <>
            <TextField
              label="Plot location"
              name="Plot location"
              required
              placeholder="Colony, area"
            />
            <TextField label="Plot size" name="Plot size" required placeholder="e.g. 400 sq. yds" />
          </>
        )}

        {kind === 'interest' && (
          <SelectField
            label="Looking for"
            name="Looking for"
            options={['2 BHK', '3 BHK', '4 BHK', 'Not sure yet']}
            defaultValue="3 BHK"
            className="sm:col-span-2"
          />
        )}

        <TextArea
          label="Message"
          name="Message"
          className="sm:col-span-2"
          placeholder={
            kind === 'partner'
              ? 'Road width, facing, title status, anything else we should know'
              : 'Preferred time for a call or site visit'
          }
        />

        {/* Honeypot for bots; hidden from people and assistive tech */}
        <input
          type="checkbox"
          name="botcheck"
          className="hidden"
          tabIndex={-1}
          aria-hidden="true"
        />

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted text-xs">
            We only use these details to reply to you. See our{' '}
            <Link to="/privacy-policy" className="underline underline-offset-2">
              privacy policy
            </Link>
            .
          </p>
          <Button
            type="submit"
            size="lg"
            disabled={status.state === 'sending'}
            className="h-auto min-h-12 py-3 text-center whitespace-normal"
          >
            {status.state === 'sending' && (
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            )}
            {submitLabel ?? (kind === 'interest' ? 'Register interest' : 'Send enquiry')}
          </Button>
        </div>
      </form>

      <div aria-live="polite" className="mt-4 min-h-6 text-sm">
        {status.state === 'sent' && (
          <p className="text-status-completed flex items-start gap-2 rounded-xl bg-[#e4f1ea] p-4">
            <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {status.via === 'email'
              ? 'Thank you. We have your details and will call you back shortly.'
              : 'WhatsApp should have opened with your details. Just press send.'}
          </p>
        )}
        {status.state === 'error' && (
          <p className="flex items-start gap-2 rounded-xl bg-[#fbeaea] p-4 text-[#9b1c1f]">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {status.message}
          </p>
        )}
      </div>

      {company.whatsapp && (
        <div className="border-line text-muted mt-2 flex flex-wrap items-center gap-3 border-t pt-5 text-sm">
          Prefer to chat?
          <ButtonAnchor
            variant="secondary"
            size="sm"
            href={whatsappHref(company.whatsapp, waMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="size-4 text-[#1f8a4c]" aria-hidden="true" /> WhatsApp us
          </ButtonAnchor>
        </div>
      )}
    </div>
  )
}
