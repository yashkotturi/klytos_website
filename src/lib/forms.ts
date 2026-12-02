import { WEB3FORMS_KEY } from '@/config/site'
import { company } from '@/data/projects'
import { whatsappHref } from './text'

export type LeadFields = Record<string, string>

export type SubmitResult =
  { ok: true; via: 'email' } | { ok: true; via: 'whatsapp' } | { ok: false; message: string }

/** Turns form fields into a readable WhatsApp message. */
export function leadToWhatsAppText(subject: string, fields: LeadFields): string {
  const lines = Object.entries(fields)
    .filter(([, v]) => v.trim())
    .map(([k, v]) => `${k}: ${v}`)
  return `${subject}\n\n${lines.join('\n')}`
}

/**
 * Sends a lead to Web3Forms (emails it to the owner's inbox). When no access key is configured
 * it opens WhatsApp with the same details instead, so leads are never silently lost.
 */
export async function submitLead(subject: string, fields: LeadFields): Promise<SubmitResult> {
  if (!WEB3FORMS_KEY) {
    if (!company.whatsapp) return { ok: false, message: 'No form backend is configured.' }
    window.open(
      whatsappHref(company.whatsapp, leadToWhatsAppText(subject, fields)),
      '_blank',
      'noopener',
    )
    return { ok: true, via: 'whatsapp' }
  }
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `${subject} | ${company.name} website`,
        from_name: `${company.name} website`,
        ...fields,
      }),
    })
    const data: unknown = await res.json().catch(() => null)
    const success =
      typeof data === 'object' && data !== null && 'success' in data && data.success === true
    if (res.ok && success) return { ok: true, via: 'email' }
    return { ok: false, message: 'The form could not be sent. Please try WhatsApp or call us.' }
  } catch {
    return { ok: false, message: 'Network error. Please check your connection or use WhatsApp.' }
  }
}

/** Phone number: optional +, then 10–15 digits/spaces. (Kept simple; valid under the `v` regex flag.) */
export const PHONE_PATTERN = '\\+?[0-9 ]{10,15}'
