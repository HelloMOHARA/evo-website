import Link from 'next/link';
import Audiences from '@/components/Audiences';
import ClosingCta from '@/components/ClosingCta';
import GettingStarted from '@/components/GettingStarted';
import PageHero from '@/components/PageHero';
import Illustration from '@/components/Illustration';
import RepairJourney from '@/components/RepairJourney';
import { priceAddOns, variableWorks } from '@/data/plans';

export const metadata = {
  title: 'How EVO works | We manage the entire repair journey',
  description:
    'EVO manages the entire repair journey, using the EVO Living App, the EVO MARS platform and the EVO Trades App.',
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
        title={
          <>
            We manage the <em>entire repair journey</em>
          </>
        }
        lead="EVO is a technology-enabled repairs and maintenance service with the resident at its centre. Our digital workflow transforms how repairs are reported, managed and resolved, from the first report to the finished work."
        crumbs={[{ label: 'How it works' }]}
        art="evo-app-services"
      />

      <section className="section" aria-labelledby="apps-title">
        <div className="container">
          <div className="section-head">
            <h2 id="apps-title">The technology behind every repair</h2>
            <p className="lead">
              EVO&rsquo;s digital workflow combines modern ways of working with an accredited and vetted trades network.
              Residents can report an issue in under 30 seconds on the EVO Living App. Tradespeople receive their jobs
              through the EVO Trades App, so they can focus on fixing the problem without the burden of quotes and
              admin. Landlords can see everything in the EVO MARS platform.
            </p>
          </div>
          <div className="mt-2">
            <Audiences />
          </div>
        </div>
      </section>

      <section className="section journey-band" aria-labelledby="journey-title">
        <div className="container">
          <h2 id="journey-title">The journey of a repair</h2>
          <RepairJourney />
        </div>
      </section>

      <section className="section brand-panel brand-panel--left" aria-labelledby="who-title">
        <div className="container">
          <div className="split-art">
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
            <Illustration name="evo-hero-home" size={440} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cover-title">
        <div className="container">
          <h2 id="cover-title">What we cover</h2>
          <div className="scope3 mt-2">
            <div className="scope-col scope-col--plan">
              <h3>Reactive repairs in your plan</h3>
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
              <h3>Optional compliance and communal cover</h3>
              <p>A monthly price per home, added to your plan.</p>
              <Works items={priceAddOns} />
              <p className="scope-note">
                <Link href="/compliance/statutory" className="text-link">
                  Statutory compliance
                </Link>
              </p>
            </div>
            <div className="scope-col">
              <h3>Other works, quoted for your approval</h3>
              <p>EVO scopes and prices this work, and starts once you approve it.</p>
              <Works items={variableWorks} />
            </div>
          </div>
        </div>
      </section>
      <GettingStarted />
      <ClosingCta />
    </>
  );
}
