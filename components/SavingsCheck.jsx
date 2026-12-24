'use client';

import { useState } from 'react';
import Link from 'next/link';
import { plans, combinedPrice } from '@/data/plans';

// Under the homepage plans: type what you spend on repairs and maintenance per home each year and
// see the difference on each plan (Steve, 24 December 2026). The sums use the reader's own figure
// and the prices in data/plans.js. A plan that costs more says so, and Home Trust has no published
// price, so it never shows a figure. Nothing typed here is stored or sent anywhere.
const pounds = (n) => `£${n.toLocaleString('en-GB', { maximumFractionDigits: 0 })}`;

function Result({ plan, spend }) {
  const monthly = combinedPrice('standard', plan.id);
  if (monthly == null) {
    return (
      <>
        <p className="savings__figure">{plan.priceLabel}</p>
        <p>
          <Link href="/contact">Contact us</Link> for a price to compare with your {pounds(spend)}.
        </p>
      </>
    );
  }
  const yearly = monthly * 12;
  const saving = Math.round(spend - yearly);
  return (
    <>
      <p className={`savings__figure ${saving > 0 ? 'savings__figure--save' : ''}`}>
        {saving > 0 && `Save ${pounds(saving)} a year`}
        {saving < 0 && `${pounds(-saving)} a year more`}
        {saving === 0 && 'The same cost'}
      </p>
      <p>
        {plan.name} costs {pounds(yearly)} per home, per year.
      </p>
    </>
  );
}

export default function SavingsCheck() {
  const [value, setValue] = useState('');
  const spend = Math.round(Number(value));
  const ready = spend > 0;
  return (
    <div className="savings">
      <h3>How much could you save?</h3>
      <div className="savings__ask">
        <label htmlFor="savings-spend">
          What do you spend on repairs and maintenance for each home, per year? Enter an average, without VAT.
        </label>
        <div className="savings__input">
          <span aria-hidden="true">£</span>
          <input
            id="savings-spend"
            className="input"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={7}
            value={value.replace(/\B(?=(\d{3})+$)/g, ',')}
            onChange={(e) => setValue(e.target.value.replace(/\..*$/, '').replace(/\D/g, '').slice(0, 6))}
          />
        </div>
      </div>
      <div aria-live="polite">
        {ready && (
          <>
            <ul className="savings__results">
              {plans.map((p) => (
                <li key={p.id}>
                  <h4>{p.name}</h4>
                  <Result plan={p} spend={spend} />
                </li>
              ))}
            </ul>
            <p className="small muted mt-2 mb-0">
              This is an estimate per home, using our standard London prices without VAT. Repairs over the plan limit,
              and work the plan does not cover, are charged separately.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
