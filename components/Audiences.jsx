import Image from 'next/image';
import Link from 'next/link';
import Laptop from './Laptop';

// Brief 6.6: three blocks, labels in one colour.
export const audiences = [
  {
    id: 'living',
    label: 'For residents',
    product: 'EVO Living App',
    anchor: 'living-app',
    lead: 'A mobile app that lets residents report issues quickly and easily.',
    points: [
      'Report a problem in under 30 seconds',
      'Real-time job updates and messaging',
      'FAQs and document storage',
      'Report an emergency',
    ],
    img: '/images/app/living-app-home-framed.webp',
    w: 652,
    h: 1271,
    alt: 'EVO Living App home screen with Report a problem and Emergency buttons',
    more: 'Residents can see their past and upcoming appointments, and can phone, WhatsApp or email us if they prefer.',
    link: { href: '/residents', label: 'Residents hub' },
  },
  {
    id: 'mars',
    label: 'For landlords and property managers',
    product: 'EVO MARS platform',
    anchor: 'mars',
    lead: 'A single place for property data, compliance, repairs and full service history.',
    points: [
      'Real-time visibility on every job',
      'Combined compliance and repairs view',
      'Asset data and enriched property records',
      'Full audit trail',
      'Dashboards you can customise',
      'Eva, our AI assistant',
    ],
    laptop: true,
    more: 'Ask Eva any question about your data in everyday English, and get the answer in the format you need, such as a graph or an Excel file.',
  },
  {
    id: 'trades',
    label: 'For trades',
    product: 'EVO Trades App',
    anchor: 'trades-app',
    lead: 'Uber-style job matching, with full property and job information.',
    points: [
      'Jobs matched to skills and area',
      'Access details and service history',
      'Real-time job updates and messaging',
      'An accredited and vetted trades network',
    ],
    img: '/images/app/trades-app-home-framed.webp',
    w: 652,
    h: 1271,
    alt: 'EVO Trades App home screen with new, upcoming and completed jobs',
    more: 'Tradespeople are given jobs, not quotes, in the area they work in. Full access details and property history give them the best chance of resolving the issue first time.',
    link: { href: '/trades', label: 'Trades hub' },
  },
];

export default function Audiences() {
  return (
    <div className="tech">
      {audiences.map((a) => (
        <article className="tech__item" id={a.anchor} key={a.id}>
          <div className="tech__pic">
            {a.laptop ? (
              <Laptop sizes="320px" />
            ) : (
              <Image src={a.img} alt={a.alt} width={a.w} height={a.h} sizes="150px" />
            )}
          </div>
          <h3>{a.product}</h3>
          <p className="tech__for">{a.label}</p>
          <p>{a.lead}</p>
          <ul className="tick-list tick-list--compact">
            {a.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p>{a.more}</p>
          {a.link && (
            <Link href={a.link.href} className="btn btn-primary">
              {a.link.label}
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}
