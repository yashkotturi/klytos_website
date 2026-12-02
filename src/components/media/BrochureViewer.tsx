import { useEffect, useRef, useState } from 'react'
import { Download, ExternalLink, FileText, X } from 'lucide-react'
import Img from '@/components/media/Img'
import { Button, ButtonAnchor } from '@/components/ui/Button'
import { TextField } from '@/components/forms/Field'
import { features } from '@/config/site'
import { fileSize } from '@/lib/assets'
import { PHONE_PATTERN, submitLead } from '@/lib/forms'

/** Inline PDFs are unreliable on phones and iOS/iPadOS, so only embed on capable desktops. */
function canEmbedPdf(): boolean {
  const ua = navigator.userAgent
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  const isAndroid = /Android/.test(ua)
  return !isIOS && !isAndroid && window.matchMedia('(min-width: 1024px)').matches
}

export default function BrochureViewer({
  src,
  title,
  cover,
}: {
  src: string
  /** e.g. "Urban Edge brochure" */
  title: string
  /** Image shown on the mobile card (usually the project hero) */
  cover?: string
}) {
  const [embed, setEmbed] = useState(false)
  const [leadOpen, setLeadOpen] = useState(false)
  const size = fileSize(src)
  const fileName = src.split('/').pop()

  useEffect(() => {
    // Client-only capability check; the pre-rendered HTML always shows the card.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEmbed(canEmbedPdf())
  }, [])

  const downloadProps = features.brochureLeadCapture
    ? {
        href: src,
        onClick: (e: React.MouseEvent) => {
          e.preventDefault()
          setLeadOpen(true)
        },
      }
    : { href: src, download: fileName }

  const actions = (
    <div className="flex flex-wrap gap-3">
      <ButtonAnchor variant="secondary" href={src} target="_blank" rel="noopener">
        <ExternalLink className="size-4" aria-hidden="true" /> Open in new tab
      </ButtonAnchor>
      <ButtonAnchor variant="primary" {...downloadProps}>
        <Download className="size-4" aria-hidden="true" /> Download{size ? ` (${size})` : ''}
      </ButtonAnchor>
    </div>
  )

  return (
    <div>
      {embed ? (
        <div className="border-line bg-surface-alt shadow-soft aspect-[4/3] overflow-hidden rounded-2xl border">
          <iframe src={`${src}#view=FitH`} title={title} className="size-full" loading="lazy" />
        </div>
      ) : (
        <div className="border-line bg-card shadow-soft flex flex-col overflow-hidden rounded-2xl border sm:flex-row">
          <div className="bg-surface-alt relative aspect-[4/3] sm:w-2/5">
            {cover && (
              <Img
                src={cover}
                alt=""
                sizes="(min-width: 640px) 40vw, 100vw"
                className="block size-full"
                imgClassName="size-full object-cover"
              />
            )}
            <span className="bg-ink/35 absolute inset-0 grid place-items-center">
              <FileText className="size-12 text-white" aria-hidden="true" />
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-center gap-4 p-6">
            <div>
              <p className="font-display text-h3">{title}</p>
              <p className="text-muted mt-1 text-sm">PDF{size ? `, ${size}` : ''}</p>
            </div>
            <ButtonAnchor
              variant="primary"
              href={src}
              target="_blank"
              rel="noopener"
              className="self-start"
            >
              <FileText className="size-4" aria-hidden="true" /> Open brochure
            </ButtonAnchor>
          </div>
        </div>
      )}
      <div className="mt-5">{actions}</div>
      {leadOpen && (
        <LeadCaptureDialog
          src={src}
          fileName={fileName}
          title={title}
          onClose={() => setLeadOpen(false)}
        />
      )}
    </div>
  )
}

/** Optional: asks for name + phone before the download (features.brochureLeadCapture). */
function LeadCaptureDialog({
  src,
  fileName,
  title,
  onClose,
}: {
  src: string
  fileName?: string
  title: string
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    ref.current?.showModal()
  }, [])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setSending(true)
    await submitLead(`Brochure download: ${title}`, {
      Name: String(data.get('Name') ?? ''),
      Phone: String(data.get('Phone') ?? ''),
      Page: window.location.pathname,
    })
    setSending(false)
    const a = document.createElement('a')
    a.href = src
    if (fileName) a.download = fileName
    a.click()
    onClose()
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      className="shadow-lift backdrop:bg-ink/60 m-auto w-[min(92vw,28rem)] rounded-2xl p-0"
      aria-labelledby="lead-title"
    >
      <form onSubmit={onSubmit} className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="lead-title" className="text-h3">
            Get the brochure
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="hover:bg-ink/5 rounded-full p-1"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <p className="text-muted text-sm">
          Leave your name and number and the download starts right away.
        </p>
        <TextField label="Name" name="Name" required autoComplete="name" />
        <TextField
          label="Phone"
          name="Phone"
          type="tel"
          required
          autoComplete="tel"
          pattern={PHONE_PATTERN}
        />
        <Button type="submit" size="lg" className="w-full" disabled={sending}>
          <Download className="size-4" aria-hidden="true" /> Download brochure
        </Button>
      </form>
    </dialog>
  )
}
