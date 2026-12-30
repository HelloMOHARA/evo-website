import Link from 'next/link';
import { plans, combinedPrice, coverPath, formatPrice } from '@/data/plans';

// The homepage plan cards, in the style of the Bronze, Silver and Gold cards on the original
// evo-pm.com (Steve, 24 December 2026). The colours step up with the plans, but the plans keep
// their own names. The wording and prices come from data/plans.js.
export const tiers = { home500: 'bronze', home1000: 'silver', homeTrust: 'gold' };

export function Shield() {
  return (
    <svg className="plan-card3__badge" viewBox="0 0 28 32" width="28" height="32" fill="none" aria-hidden="true">
      <path
        d="M14 2 26 5.5V16c0 7-5 11.5-12 14C7 27.500 2 23 2 16V5.500Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="m14 9.500 1.800 3.700 4 .6-2.900 2.800.7 4-3.600-1.900-3.600 1.900.7-4-2.900-2.800 4-.6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PlanCards() {
  return (
    <ul className="plan-cards3">
      {plans.map((p) => {
        const price = combinedPrice('standard', p.id);
        return (
          <li key={p.id} id={p.id} className={`plan-card3 plan-card3--${tiers[p.id]}`}>
            <Shield />
            <h3>{p.name}</h3>
            <ul className="plan-card3__list">
              <li>Repairs up to £{p.threshold.toLocaleString('en-GB')} each</li>
              <li>{p.coverage}</li>
            </ul>
            <Link href={coverPath(p.id)} className="plan-card3__more">
              See what {p.name} covers
            </Link>
            <div className="plan-card3__foot">
              {price == null ? (
                <p className="plan-card3__price">{p.priceLabel}</p>
              ) : (
                <p className="plan-card3__price">
                  {formatPrice(price).replace('.00', '')} <span>per home, per month</span>
                </p>
              )}
              <Link href="/contact" className="plan-card3__btn" aria-label={`Get in touch about ${p.name}`}>
                Get in touch
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
