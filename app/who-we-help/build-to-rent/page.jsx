import Link from 'next/link';
import ClosingCta from '@/components/ClosingCta';
import Icon from '@/components/Icon';
import Illustration from '@/components/Illustration';
import PageHero from '@/components/PageHero';
import { coverPath } from '@/data/plans';
import { testimonials } from '@/data/testimonials';

export const metadata = {
  title: 'Repairs for Build to Rent and institutional PRS | EVO',
  description:
    'A fully managed, fixed-price repairs service for Build to Rent and institutional private rented portfolios, with a resident experience that supports retention.',
  alternates: { canonical: '/who-we-help/build-to-rent' },
};

const FIGURES = [
  ['30%', 'Increase in retention over a year, reported by LRM'],
  ['4.8/5', 'Average resident rating of a completed repair'],
  ['90%+', 'First-time fix rate'],
];

const TRUST = [
  ['wallet', 'Repairs up to £2,500', 'Labour and materials for each repair, plus VAT.'],
  ['shieldCheck', 'Around 99% of reactive work covered', 'Complete peace of mind for landlords and residents.'],
  ['clock', 'No limit on repairs in the plan', 'The monthly price per home stays the same.'],
];

export default function BuildToRentPage() {
  const quote = testimonials.craigJackson;
  return (
    <>
      <PageHero
        eyebrow="Build to Rent &amp; institutional PRS"
        title="A modern repairs service for Build to Rent"
        lead="Newer buildings come with high expectations of maintenance and building services. EVO manages every repair from the digital report to the completed job, and keeps the record for you."
        crumbs={[{ label: 'Who we help' }, { label: 'Build to Rent & institutional PRS' }]}
        art="evo-build-to-rent"
      />

      <section className="ev2-band" aria-labelledby="retention-title">
        <div className="container">
          <h2 id="retention-title">Good repairs support renewals</h2>
          <p>
            Build to Rent residents pay a market rent and choose whether to stay. A reliable repairs service gives them
            a good reason to renew.
          </p>
          <div className="ev2-band-grid">
            {FIGURES.map(([v, l]) => (
              <div className="ev2-band-item" key={v}>
                <span className="ev2-figure">{v}</span>
                <p>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-art">
          <div>
            <h2>The digital service residents expect</h2>
            <p>
              Residents are used to ordering a taxi or a takeaway on their phone and following its progress. EVO offers
              repairs in the same way.
            </p>
            <ul className="tick-list mb-0">
              <li>Report a repair in the app in under 30 seconds</li>
              <li>Choose an appointment that suits them</li>
              <li>See who is coming and follow their arrival</li>
              <li>Rate the completed job, so you can see satisfaction by building</li>
            </ul>
          </div>
          <Illustration name="evo-tracking" size={420} />
        </div>
      </section>

      <section className="section section--grey">
        <div className="container">
          <div className="section-head">
            <h2>Home Trust, the plan for newer homes</h2>
            <p className="lead">
              Newer systems and fittings have different needs from those in older homes, so Home Trust is designed and
              priced for them.
            </p>
          </div>
          <ul className="wwh-worth">
            {TRUST.map(([icon, t, d]) => (
              <li key={t}>
                <Icon name={icon} size={20} />
                <div>
                  <strong>{t}</strong>
                  <span>{d}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 mb-0">
            <Link href={coverPath('homeTrust')} className="text-link">
              See Home Trust pricing
            </Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What our customers say</h2>
          <figure className="quote quote--card quote--large">
            <blockquote>
              <p>{quote.quote}</p>
            </blockquote>
            <figcaption>
              {quote.name}, {quote.role}
            </figcaption>
          </figure>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
