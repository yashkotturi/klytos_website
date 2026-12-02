import { MessageCircle } from 'lucide-react'
import { company } from '@/data/projects'
import { whatsappHref } from '@/lib/text'

/** Floating WhatsApp click-to-chat button. */
export default function WhatsAppFab() {
  if (!company.whatsapp) return null
  return (
    <a
      href={whatsappHref(
        company.whatsapp,
        `Hi ${company.name}, I'd like to know more about your homes.`,
      )}
      target="_blank"
      rel="noopener noreferrer"
      className="shadow-lift fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-[#1f8a4c] text-white transition-transform hover:scale-105 md:right-6 md:bottom-6"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </a>
  )
}
