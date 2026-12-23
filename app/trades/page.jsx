import Link from 'next/link';
import AppBadges from '@/components/AppBadges';
import Illustration from '@/components/Illustration';
import PageHero from '@/components/PageHero';
import PhoneJourney from '@/components/PhoneJourney';
import Tbc from '@/components/Tbc';

export const metadata = {
  title: 'Join the EVO trades network | EVO',
  description:
    'Join a network of high-quality tradespeople supporting housing associations, Councils and Build to Rent. Real jobs in your area, with no invoicing.',
  alternates: { canonical: '/trades' },
};

const WHY = [
  ['Guaranteed work', 'Real jobs, with no quotes to win first.'],
  ['Your availability', 'Set your own hours and manage your own calendar.'],
  ['Your trade, your area', 'Jobs match your skills and the area you choose.'],
  ['See the job first', 'Read the details and view the photos before you accept.'],
  ['Your choice', 'Only do the jobs you choose.'],
  ['No admin', 'EVO self-bills, so there are no invoices to send.'],
];

const STEPS = [
  {
    title: 'A resident reports a repair',
    body: 'They add photos and choose times that suit them.',
    img: '/images/guides/living-app-step-3.webp',
    w: 420,
    h: 865,
    alt: 'A resident describing a repair and adding a photo in the EVO Living App',
    tap: [23, 88],
  },
  {
    title: 'The job reaches your app',
    body: 'You see new jobs that match your trade and area.',
    img: '/images/app/trades-app-home-framed.webp',
    w: 652,
    h: 1271,
    alt: 'The EVO Trades App home screen, with New Jobs at the top',
    tap: [31, 31],
  },
  {
    title: 'You accept it',
    body: 'Choose a time the resident has already offered.',
    img: '/images/app/trades-app-emergency-job.webp',
    w: 420,
    h: 747,
    alt: 'A new job in the EVO Trades App, with a button to accept it',
    frame: true,
    tap: [50, 91],
  },
];

export default function TradesPage() {
  return (
    <>
      <PageHero
        eyebrow="Trades network"
        title="No more quotes. Just real jobs, paid within 14 days."
        lead="Join our trades network to help support local housing associations, Councils and Build to Rent providers. Select the area you want to work in, qualify your skills through the EVO PQQ and start receiving jobs."
        crumbs={[{ label: 'Trades' }]}
        art="evo-what-we-do"
      >
        <p>
          <strong>Download the app and apply through the app</strong>
        </p>
        <AppBadges app="trades" />
        <p className="mt-2 mb-0">
          <Tbc>confirm 14-day payment, and that tradespeople can apply in the app</Tbc>
        </p>
      </PageHero>

      <section className="section" aria-labelledby="why-title">
        <div className="container split-art">
          <div>
            <h2 id="why-title">Why join the network</h2>
            <p>
              EVO connects high-quality tradespeople with landlords who need repairs in their area. You choose the work,
              and we take care of the admin.
            </p>
            <ul className="why-join">
              {WHY.map(([t, d]) => (
                <li key={t}>
                  <strong>{t}</strong>
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <Illustration name="evo-hero-home" size={440} />
        </div>
      </section>

      <section className="section section--grey" aria-labelledby="how-title">
        <div className="container">
          <h2 id="how-title">How it works</h2>
          <PhoneJourney steps={STEPS} />
        </div>
      </section>

      <section className="section" aria-label="Pay and requirements">
        <div className="container grid-2">
          <div>
            <h2>Know the price and the job</h2>
            <p className="mb-0">
              The pre-approved EVO rate card gives you a good idea of what you will be paid. The app tells you what to
              fix or investigate, so you can bring the right parts for a first-time fix.
            </p>
          </div>
          <div>
            <h2>What you need</h2>
            <ul className="tick-list">
              <li>A basic DBS check</li>
              <li>Proof of insurance</li>
              <li>The qualifications and accreditations for your trade</li>
            </ul>
            <p>
              We ask you to work to a high standard and give residents the service they expect. Our tradesperson&rsquo;s
              code of conduct has the full details. <Tbc>code of conduct to be supplied</Tbc>
            </p>
            <p className="mb-0">
              <Link href="/faqs/trades-service" className="text-link">
                Trades FAQs
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="join-band" aria-labelledby="join-title">
        <div className="container">
          <h2 id="join-title">Join the EVO trades network</h2>
          <p>Download the EVO Trades App and apply through the app.</p>
          <AppBadges app="trades" />
        </div>
      </section>
    </>
  );
}
