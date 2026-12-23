import Link from 'next/link';
import { plans, addons, orgTypes, combinedPrice, communalBlockCharge, coverPath } from '@/data/plans';

const money = (n) => `£${Number.isInteger(n) ? n : n.toFixed(2)}`;

// The clickable price boxes: repair plans on the homepage and pricing page, and optional
// cover on the pricing page. Each opens its own page. Prices come from data/plans.js.
function Box({ href, id, name, price, unit = 'per home, per month', children }) {
  return (
    <li id={id}>
      <Link href={href} className="plan-box">
        <span className="plan-box__name">{name}</span>
        <span className={`plan-box__price ${typeof price === 'string' ? 'plan-box__price--poa' : ''}`}>
          {typeof price === 'string' ? (
            price
          ) : (
            <>
              {money(price)} <small>{unit}</small>
            </>
          )}
        </span>
        {children}
      </Link>
    </li>
  );
}

export function PlanBoxes({ detail = false }) {
  return (
    <ul className="plan-boxes">
      {plans.map((p) => (
        <Box key={p.id} id={p.id} href={coverPath(p.id)} name={p.name} price={combinedPrice('standard', p.id) ?? p.priceLabel}>
          <span>Repairs up to £{p.threshold.toLocaleString('en-GB')} each</span>
          <span>{p.coverage}</span>
          {detail && <span className="plan-box__more">See what {p.name} covers</span>}
        </Box>
      ))}
    </ul>
  );
}

export function CoverBoxes() {
  return (
    <ul className="plan-boxes">
      {addons.map((a) => (
        <Box key={a.id} id={a.id} href={coverPath(a.id)} name={a.name} price={orgTypes[0].addons[a.id]}>
          {a.id === 'communal' && (
            <span>
              Plus {money(communalBlockCharge.amount)} {communalBlockCharge.per}
            </span>
          )}
          <span>{a.summary}</span>
          <span className="plan-box__more">See what is covered</span>
        </Box>
      ))}
    </ul>
  );
}
