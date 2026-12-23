import Link from 'next/link';
import Audiences from '@/components/Audiences';
import ClosingCta from '@/components/ClosingCta';
import FullJourney from '@/components/FullJourney';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import { priceAddOns, variableWorks } from '@/data/plans';

export const metadata = {
  title: 'How EVO works | Repairs managed from report to completion',
  description:
    'How EVO manages repairs from the first report to the completed job, with the EVO Living App, the EVO Trades App and the EVO Dashboard.',
  alternates: { canonical: '/how-it-works' },
};

const inPlan = [
  'Heating',
  'Plumbing and drainage',
  'Electrical',
  'Locks, doors and windows',
  'Carpentry, tiling, flooring and decoration',
  'General household fixtures and fittings',
];

function Works({ items }) {
  return (
    <ul className="scope-list scope-list--detail">
      {items.map((w) => (
        <li key={w.what}>
          <strong>{w.what}</strong>
          <span>{w.sub}</span>
        </li>
      ))}
    </ul>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="One service, from the first report to the completed repair"
        lead="EVO manages every repair for you. Residents, tradespeople and landlords are connected through one system, so everyone can see what is happening."
        crumbs={[{ label: 'How it works' }]}
        art="evo-app-services"
      />

      <section className="section" aria-labelledby="apps-title">
        <div className="container">
          <h2 id="apps-title">The apps and dashboard</h2>
          <div className="mt-2">
            <Audiences />
          </div>
        </div>
      </section>

      <section className="section section--grey" aria-labelledby="journey-title">
        <div className="container">
          <h2 id="journey-title">The journey of a repair</h2>
          <p>Each step is recorded as it happens.</p>
          <FullJourney twoColumn />
        </div>
      </section>

      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="ev3-split">
            <div>
              <h2 id="who-title">Who does the work</h2>
              <p>
                Repairs are carried out by a network of around 100 contractors, mostly small regional businesses who
                know their area. EVO checks their insurance, accreditation and competence before their first job.
              </p>
              <ul className="tick-list mb-0">
                <li>24/7 emergency cover</li>
                <li>Vetted, DBS-checked tradespeople</li>
                <li>ISO 9001, 14001, 45001 and 27001</li>
              </ul>
            </div>
            <Photo
              src="/images/photos/evo-operative-radiator-repair.webp"
              alt="An EVO operative in branded kit fitting a valve to a radiator in a resident's home"
              width={1500}
              height={750}
              sizes="(min-width: 880px) 46vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="section section--grey" aria-labelledby="cover-title">
        <div className="container">
          <h2 id="cover-title">What we cover</h2>
          <div className="scope3 mt-2">
            <div className="scope-col scope-col--plan">
              <span className="scope-tag">In your plan</span>
              <h3>Reactive repairs</h3>
              <p>One fixed monthly fee per home, with no limit on the number of repairs in your plan.</p>
              <ul className="scope-list">
                {inPlan.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="scope-note">
                <Link href="/pricing" className="text-link">
                  Plans and pricing
                </Link>
              </p>
            </div>
            <div className="scope-col">
              <span className="scope-tag">Optional cover</span>
              <h3>Compliance and communal</h3>
              <p>A monthly price per home, added to your plan.</p>
              <Works items={priceAddOns} />
              <p className="scope-note">
                <Link href="/compliance/statutory" className="text-link">
                  Statutory compliance
                </Link>
              </p>
            </div>
            <div className="scope-col">
              <span className="scope-tag">Other works</span>
              <h3>Quoted for your approval</h3>
              <p>EVO scopes and prices this work, and starts once you approve it.</p>
              <Works items={variableWorks} />
            </div>
          </div>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
