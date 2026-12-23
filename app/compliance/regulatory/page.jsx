import Link from 'next/link';
import ClosingCta from '@/components/ClosingCta';
import Figures from '@/components/Figures';
import { IconBadge } from '@/components/Icon';
import PageHero from '@/components/PageHero';
import { complianceFigures } from '@/data/site';

export const metadata = {
  title: "Regulatory compliance, Awaab's Law, damp and mould | EVO",
  description:
    "How EVO helps social landlords meet Awaab's Law timescales, manage damp and mould, and hold the evidence for consumer standards and the Housing Ombudsman.",
  alternates: { canonical: '/compliance/regulatory' },
};

const GUIDANCE_URL =
  'https://www.gov.uk/government/publications/awaabs-law-phase-2-guidance-for-social-housing-landlords/awaabs-law-phase-2-guidance-for-social-landlords';

const AREAS = [
  [
    'shieldCheck',
    'Consumer standards',
    'The regulator grades landlords from C1 to C4. EVO records show how repairs are delivered and how homes are maintained.',
  ],
  ['clock', 'Awaab’s Law', 'Hazards must be investigated and made safe within fixed timescales. EVO tracks each one.'],
  [
    'chart',
    'Tenant Satisfaction Measures',
    'Results are submitted to the regulator each year. EVO collects a rating from residents after each repair.',
  ],
  [
    'scales',
    'Housing Ombudsman',
    'When a complaint is investigated, the full history of the repair is ready to share.',
  ],
];

// Checked 22 December 2026 against the MHCLG phase 2 guidance linked on the page.
const TIMESCALES = [
  ['Emergency hazard', 'Investigate and make safe', 'Within 24 hours'],
  ['Significant hazard', 'Investigate', 'Within 10 working days of becoming aware'],
  ['Significant hazard', 'Send the resident a written summary', 'Within 3 working days of the investigation ending'],
  ['Significant hazard', 'Complete safety work', 'Within 5 working days of the investigation ending'],
];

const RECORDED = [
  ['At report', 'What the resident said, with their photographs and the time of the report.'],
  ['At priority', 'The priority given, the timescale that applies and who made the decision.'],
  ['On attendance', 'Arrival time, the tradesperson who attended and photographs before work starts.'],
  ['On completion', 'The work done, the materials used, photographs afterwards and the resident’s rating.'],
  [
    'On no access',
    'The visit and each attempt to make contact. This is the record landlords must be able to show the regulator or the Ombudsman.',
  ],
  ['On repeat visits', 'Return visits are linked to the original job, so repeat work is visible.'],
];

export default function RegulatoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Regulatory compliance"
        title="Evidence for the regulator, ready when you need it"
        lead="EVO delivers repairs to the timescales that apply and records the evidence as the work happens. The legal duty stays with the housing provider."
        crumbs={[{ href: '/compliance', label: 'Compliance' }, { label: 'Regulatory' }]}
        art="evo-local-authority"
      />

      <section className="ev2-band" aria-labelledby="areas-title">
        <div className="container">
          <h2 id="areas-title">Regulatory requirements</h2>
          <div className="ev2-band-grid">
            {AREAS.map(([icon, t, d]) => (
              <div className="ev2-band-item" key={t}>
                <IconBadge name={icon} />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="awaabs-law" aria-labelledby="awaab-title">
        <div className="container">
          <h2 id="awaab-title">Awaab&rsquo;s Law</h2>
          <div className="grid-2 mt-2">
            <div className="card">
              <h3>Phase 1</h3>
              <p className="mb-0">
                In force since 27 October 2025. It covers damp and mould, and all emergency hazards.
              </p>
            </div>
            <div className="card">
              <h3>Phase 2</h3>
              <p className="mb-0">
                In force since 30 November 2026. It adds excess cold and heat, falls, structural collapse, fire and
                explosions, electrical hazards, and domestic hygiene.
              </p>
            </div>
          </div>
          <h3 className="mt-3">The timescales</h3>
          <ul className="timescales timescales--wide">
            {TIMESCALES.map(([hazard, what, when]) => (
              <li key={what} className={hazard.startsWith('Emergency') ? 'emergency' : ''}>
                <span className="hazard">{hazard}</span>
                <span className="what">{what}</span>
                <span className="when">{when}</span>
              </li>
            ))}
          </ul>
          <p className="source">
            Further rules cover preventing a hazard from returning. Source:{' '}
            <a href={GUIDANCE_URL}>MHCLG guidance for social landlords</a>.
          </p>
          <h3>How EVO helps you meet them</h3>
          <p className="mb-0">
            The EVO system categorises each report, sets the right priority and tracks the work against its timescale.
            Dashboards and KPIs show how you are performing.
          </p>
        </div>
      </section>

      <section className="section section--grey" id="damp-and-mould" aria-labelledby="damp-title">
        <div className="container">
          <h2 id="damp-title">Damp and mould</h2>
          <p>
            Residents report damp or mould in the EVO Living App or by phone. EVO inspects the home, treats the affected
            area and checks it afterwards, with photographs and findings recorded at each stage.
          </p>
          <p>
            Damp and mould work is charged separately from the repair plans. The initial visit costs &pound;129 plus
            VAT, and any further work is quoted for your approval.
          </p>
          <p className="mb-0">
            <Link href="/residents#damp-and-mould" className="text-link">
              Residents: report damp or mould
            </Link>
          </p>
        </div>
      </section>
      <Figures items={complianceFigures} label="Damp and mould in numbers" />

      <section className="section" aria-labelledby="record-title">
        <div className="container">
          <h2 id="record-title">What EVO records</h2>
          <div className="grid-3 mt-2">
            {RECORDED.map(([k, v]) => (
              <div className="tile" key={k}>
                <h3>{k}</h3>
                <p className="mb-0">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
