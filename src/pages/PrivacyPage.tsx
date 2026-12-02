import Seo from '@/components/layout/Seo'
import PageHeader from '@/components/ui/PageHeader'
import { company } from '@/data/projects'
import { telHref } from '@/lib/text'

const UPDATED = 'December 2026'

export default function PrivacyPage() {
  const phone = company.phones[0]
  return (
    <>
      <Seo
        title="Privacy policy"
        description={`How ${company.name} collects, uses and protects the details you share through this website.`}
        path="/privacy-policy"
      />
      <PageHeader
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy policy' }]}
        title="Privacy policy"
        intro={`Last updated ${UPDATED}. In short: we only collect what you choose to send us, and we only use it to reply to you.`}
      />
      <article className="section">
        <div className="container-site text-ink-soft [&_h2]:text-h3 [&_h2]:text-ink max-w-3xl space-y-10 text-[1.0625rem] leading-relaxed [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:space-y-1.5">
          <section>
            <h2>Who we are</h2>
            <p>
              This website is run by {company.name}
              {company.office ? `, ${company.office}` : ''}. When this policy says “we” or “us”, it
              means {company.name}.
            </p>
          </section>
          <section>
            <h2>What we collect</h2>
            <p>We only collect information you type into our forms:</p>
            <ul>
              <li>
                Enquiry and site-visit forms: your name, phone number, optional email, the project
                you are asking about and your message.
              </li>
              <li>
                Register-interest form: the same details plus the home size you are looking for.
              </li>
              <li>
                Partner-with-us form: your name, phone number, plot location, plot size and message.
              </li>
            </ul>
            <p>
              If you contact us on WhatsApp or by phone, we see whatever you share there, as with
              any call or message.
            </p>
          </section>
          <section>
            <h2>Why we use it</h2>
            <ul>
              <li>
                To reply to your enquiry, arrange site visits and send you the information you asked
                for.
              </li>
              <li>To tell you about a new project if you registered interest in one.</li>
            </ul>
            <p>
              We do not sell or rent your details, and we do not add you to marketing lists you did
              not ask for.
            </p>
          </section>
          <section>
            <h2>Services that help us</h2>
            <ul>
              <li>
                Form submissions are delivered to our inbox by Web3Forms, a form-to-email service.
              </li>
              <li>
                Maps are provided by OpenStreetMap; map tiles load from their servers when you view
                a map.
              </li>
              <li>
                We use Vercel Web Analytics to count page visits. It does not use cookies and does
                not identify you personally.
              </li>
              <li>WhatsApp links open WhatsApp, which is covered by its own privacy policy.</li>
            </ul>
          </section>
          <section>
            <h2>How long we keep it</h2>
            <p>
              We keep enquiry details for as long as we are in conversation with you, and for a
              reasonable time afterwards in case you come back to us. You can ask us to delete them
              at any time.
            </p>
          </section>
          <section>
            <h2>Your choices</h2>
            <p>
              You can ask to see, correct or delete the details you have shared with us, or ask us
              to stop contacting you.
              {phone && (
                <>
                  {' '}
                  Just call{' '}
                  <a href={telHref(phone)} className="text-brand underline underline-offset-2">
                    {phone}
                  </a>
                  {company.email ? (
                    <>
                      {' '}
                      or email{' '}
                      <a
                        href={`mailto:${company.email}`}
                        className="text-brand underline underline-offset-2"
                      >
                        {company.email}
                      </a>
                    </>
                  ) : null}
                  .
                </>
              )}
            </p>
          </section>
          <section>
            <h2>Changes</h2>
            <p>
              If we change how we handle your information, we will update this page and the date at
              the top.
            </p>
          </section>
        </div>
      </article>
    </>
  )
}
