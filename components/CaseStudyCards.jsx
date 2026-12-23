import Link from 'next/link';
import Tbc from './Tbc';

// HOME-09
export const caseStudies = [
  {
    id: 'ids',
    href: '/case-studies#ids',
    client: 'Industrial Dwellings Society (IDS)',
    short: 'IDS',
    summary: 'IDS and EVO won Partnership of the Year at the Housing Executive Awards 2025.',
    stat: { value: 'Winner', label: 'Partnership of the Year 2025' },
    tbc: 'IDS result figures to be supplied',
    // ids-resident-engagement-day is 1000x1333, PORTRAIT, and this card is a landscape
    // box - half the picture was being cropped away. This one is landscape and is also an
    // IDS photograph, so the card still shows the right client.
    image: '/images/photos/ids-evo-housing-executive-awards-2025.webp',
    alt: 'The IDS and EVO teams with their award at the Housing Executive Awards 2025',
  },
  {
    id: 'bd-reside',
    href: '/case-studies#bd-reside',
    client: 'B&D Reside, Barking and Dagenham',
    short: 'B&D Reside',
    summary: 'EVO provides a full repairs service, with homes moving across in stages.',
    stat: { value: '4,500', label: 'Homes contracted' },
    tbc: 'confirm the number of homes contracted',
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
          <span className="eyebrow">Case study</span>
          <h3>{c.client}</h3>
          <span className="stat">{c.stat.value}</span>
          <span className="stat-label">{c.stat.label}</span>
          <p>
            {c.summary} {c.tbc && <Tbc>{c.tbc}</Tbc>}
          </p>
          <span className="text-link">Read the case study</span>
        </Link>
      ))}
    </div>
  );
}
