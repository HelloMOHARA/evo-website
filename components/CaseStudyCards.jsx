import Link from 'next/link';
import Tbc from './Tbc';

// HOME-09
export const caseStudies = [
  {
    id: 'ids',
    href: '/case-studies#ids',
    client: 'Industrial Dwellings Society (IDS)',
    short: 'IDS',
    // Jane's copy, 31 December 2026. The figure is from the IDS article published on evo-pm.com.
    summary: 'Repair resolution times have halved across 1,414 homes.',
    // ids-resident-engagement-day is 1000x1333, PORTRAIT, and this card is a landscape
    // box - half the picture was being cropped away. This one is landscape and is also an
    // IDS photograph, so the card still shows the right client.
    image: '/images/photos/ids-evo-housing-executive-awards-2025.webp',
    alt: 'The IDS and EVO teams with their award at the Housing Executive Awards 2025',
  },
  {
    id: 'bd-reside',
    href: '/case-studies#bd-reside',
    client: 'B&D Reside',
    short: 'B&D Reside',
    // Jane's copy, 31 December 2026. The figure is from the 380-home pilot, as reported by Inside
    // Housing in April 2024.
    summary: '80% of residents were using the app within nine months.',
    image: '/images/photos/evo-bd-reside-team.webp',
    alt: 'The EVO and B&D Reside teams together outside',
  },
];

export default function CaseStudyCards({ lead = 'ids' }) {
  const ordered = lead === 'bd-reside' ? [...caseStudies].reverse() : caseStudies;
  return (
    <div className="grid-2 swipe-mobile">
      {ordered.map((c) => (
        <Link key={c.id} href={c.href} className="card card-link card--shadow">
          <h3>{c.client}</h3>
          <p>
            {c.summary} {c.tbc && <Tbc>{c.tbc}</Tbc>}
          </p>
          <span className="text-link">Read the case study</span>
        </Link>
      ))}
    </div>
  );
}
