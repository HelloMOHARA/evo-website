import Link from 'next/link';
import Illustration from '@/components/Illustration';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { contact, company } from '@/data/site';

export const metadata = {
  title: 'Contact EVO',
  description: 'Contact EVO about repairs and maintenance for your homes, a pilot or a demonstration of the apps and dashboard.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact us"
        lead="Tell us a little about your homes and we will come back to you."
        crumbs={[{ label: 'Contact' }]}
      >
        <p className="contact-note mb-0">
          <strong>Need to report a repair?</strong> Please use the EVO Living App, or contact the helpdesk by phone,
          email, WhatsApp or SMS. This form does not reach the repairs team.{' '}
          <Link href="/residents" className="text-link">
            Ways to report a repair
          </Link>
        </p>
      </PageHero>
      <section className="section">
        <div className="container">
          <div className="split split--top split--wide-left">
            <ContactForm />
            <aside className="stack">
              <Illustration name="evo-team-group" size={190} className="section-art" />
              {/* All of this was TBC until EVO's own company-information page was migrated
                  on 25 September 2026. That page is the authority on it. */}
              <div className="card card--grey">
                <h2 style={{ fontSize: '1.1rem' }}>General enquiries</h2>
                <p>
                  {/* Sam, 27 September: hello@ for normal comms, helpdesk@ for repairs, worded
                      the way evo-pm.com/contact does it today. Saying which is which on the page
                      is the point - two addresses with no explanation is worse than one. */}
                  General enquiries: <a href={`mailto:${contact.salesEmail}`}>{contact.salesEmail}</a>
                  <br />
                  Phone: <a href="tel:+442086919293">{contact.salesPhone}</a>
                  <br />
                  WhatsApp: {contact.whatsappNumber}
                  <br />
                  SMS: <a href={`sms:${contact.smsNumber.replace(/\s/g, '')}`}>{contact.smsNumber}</a>
                </p>
                <p className="small muted">
                  Calls to and from our offices may be recorded for quality and training purposes.
                </p>
                <p className="mb-0">
                  {company.legalName}
                  <br />
                  {company.address}
                  <br />
                  <span className="muted">Head office, visits by appointment only.</span>
                  <br />
                  <span className="muted">Registered office: {company.registeredOffice}.</span>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
