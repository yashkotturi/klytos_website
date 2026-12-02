import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import Seo from '@/components/layout/Seo'
import PageHeader from '@/components/ui/PageHeader'
import EnquirySection from '@/components/forms/EnquirySection'
import MapFrame from '@/components/map/MapFrame'
import InstagramIcon from '@/components/ui/InstagramIcon'
import { ButtonAnchor } from '@/components/ui/Button'
import { OFFICE_PIN_PROJECT_SLUG } from '@/config/site'
import { company, projects } from '@/data/projects'
import { telHref, whatsappHref } from '@/lib/text'

export default function ContactPage() {
  // Temporary: the office pin uses the Tulips coordinates until the exact office pin is supplied.
  const officeCoords = projects.find((p) => p.slug === OFFICE_PIN_PROJECT_SLUG)?.coordinates
  const directions = officeCoords
    ? `https://www.google.com/maps/dir/?api=1&destination=${officeCoords.lat},${officeCoords.lng}`
    : undefined

  return (
    <>
      <Seo
        title="Contact us"
        description={`Call, WhatsApp or visit ${company.name} at our Kothapet office. Book a site visit or ask about our projects.`}
        path="/contact"
      />
      <PageHeader
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        eyebrow="Contact"
        title="Come and see us"
        intro="Visit the office, walk through a site, or simply call. We are happy to talk."
      />

      <section className="section" aria-label="Contact details">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            {company.office && (
              <div className="flex gap-4">
                <MapPin className="text-accent mt-1 size-5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-muted text-sm font-semibold tracking-wide uppercase">
                    Office
                  </h2>
                  <address className="text-ink mt-2 text-lg not-italic">{company.office}</address>
                </div>
              </div>
            )}
            {company.phones.length > 0 && (
              <div className="flex gap-4">
                <Phone className="text-accent mt-1 size-5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-muted text-sm font-semibold tracking-wide uppercase">
                    Phone
                  </h2>
                  <ul className="mt-2 space-y-1">
                    {company.phones.map((p) => (
                      <li key={p}>
                        <a href={telHref(p)} className="text-ink hover:text-brand text-lg">
                          {p}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            {company.email && (
              <div className="flex gap-4">
                <Mail className="text-accent mt-1 size-5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-muted text-sm font-semibold tracking-wide uppercase">
                    Email
                  </h2>
                  <a
                    href={`mailto:${company.email}`}
                    className="text-ink hover:text-brand mt-2 block text-lg"
                  >
                    {company.email}
                  </a>
                </div>
              </div>
            )}
            <div className="flex gap-4">
              <Clock className="text-accent mt-1 size-5 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="text-muted text-sm font-semibold tracking-wide uppercase">
                  Site visits
                </h2>
                <p className="text-ink mt-2">By appointment. Call or WhatsApp us to fix a time.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {company.whatsapp && (
                <ButtonAnchor
                  href={whatsappHref(
                    company.whatsapp,
                    `Hi ${company.name}, I'd like to know more.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!bg-[#1f8a4c] hover:!bg-[#18703d]"
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp us
                </ButtonAnchor>
              )}
              {directions && (
                <ButtonAnchor
                  href={directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <Navigation className="size-4" aria-hidden="true" /> Directions
                </ButtonAnchor>
              )}
              {company.instagram && (
                <ButtonAnchor
                  href={company.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <InstagramIcon className="size-4" /> Instagram
                </ButtonAnchor>
              )}
            </div>
          </div>
          {officeCoords && (
            <div className="lg:col-span-7">
              <MapFrame
                label={`Map showing the ${company.name} office`}
                zoom={16}
                className="aspect-[4/3]"
                pins={[
                  {
                    id: 'office',
                    lat: officeCoords.lat,
                    lng: officeCoords.lng,
                    title: `${company.name} office`,
                    subtitle: 'Haripuri Colony, Alkapuri',
                    directions,
                  },
                ]}
              />
            </div>
          )}
        </div>
      </section>

      <EnquirySection
        title="Send us a message"
        intro="Tell us what you are looking for and when suits you for a call."
      />
    </>
  )
}
