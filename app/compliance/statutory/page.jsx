import Link from 'next/link';
import ClosingCta from '@/components/ClosingCta';
import { IconBadge } from '@/components/Icon';
import PageHero from '@/components/PageHero';
import Tbc from '@/components/Tbc';
import { coverPath } from '@/data/plans';

export const metadata = {
  title: 'Statutory compliance for housing providers | EVO',
  description:
    'Gas safety, electrical inspections, appliance testing and alarm checks in the home, and fire safety and shared equipment in the block, managed by EVO.',
  alternates: { canonical: '/compliance/statutory' },
};

// Legal intervals checked 22 December 2026 against the MHCLG guidance "Electrical safety
// standards in the private and social rented sectors".
const HOME = [
  ['flame', 'Gas', ['Annual gas safety inspection and certificate', 'Annual boiler service', 'Boiler breakdown repairs']],
  [
    'bolt',
    'Electrical',
    [
      'Electrical inspection and report (EICR), required at least every five years in social housing',
      'Checks on appliances the landlord provides (PAT), also at least every five years in social housing',
    ],
  ],
  ['bell', 'Alarms', ['Smoke and heat alarm testing', 'Carbon monoxide alarm testing']],
];

const BLOCK = ['Fire safety', 'Automatic opening vents', 'Lifts', 'Gates and doors', 'Access control'];

export default function StatutoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Statutory compliance"
        title="Safety checks in the home and the block"
        lead="EVO arranges the inspection, issues the certificate and manages any follow-on work, with the records kept against each property."
        crumbs={[{ href: '/compliance', label: 'Compliance' }, { label: 'Statutory' }]}
        art="evo-what-we-do"
      />
      <section className="section" aria-labelledby="home-title">
        <div className="container">
          <h2 id="home-title">In the home</h2>
          <div className="grid-3 mt-2">
            {HOME.map(([icon, t, items]) => (
              <div className="card" key={t}>
                <IconBadge name={icon} />
                <h3>{t}</h3>
                <ul className="tick-list tick-list--compact mb-0">
                  {items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="mt-3">Compliance pricing</h3>
          <p className="mb-0">
            <Link href={coverPath('electrical')} className="text-link">
              Electrical Compliance Cover
            </Link>{' '}
            &nbsp;{' '}
            <Link href={coverPath('gasBoiler')} className="text-link">
              Gas Boiler Cover
            </Link>
          </p>
        </div>
      </section>
      <section className="ev2-band" aria-labelledby="block-title">
        <div className="container">
          <h2 id="block-title">In the block</h2>
          <p>
            EVO can manage checks and records for shared areas and equipment, including those that form part of a
            building&rsquo;s golden thread of safety information.
          </p>
          <ul className="chips">
            {BLOCK.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <Tbc>confirm EVO offers every item listed</Tbc>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
