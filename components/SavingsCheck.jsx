'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  plans,
  combinedPrice,
  industryAverageSpend,
  industryAverageSource,
  repairsPerYear,
  midSizeRepairs,
  largeRepairs,
  overLimitCost,
} from '@/data/plans';
import { Shield, tiers } from './PlanCards';

// Under the homepage plans: what each plan saves against the industry average spend per home, or
// against the reader's own figure once they type one (Steve, 30 December 2026). The average and
// the prices are in data/plans.js. A plan that costs more says so, and Home Trust has no published
// price, so it never shows a figure. Home 500 and Home 1000 also carry
// the likely cost of repairs over their limits. With a number of properties typed in, each plan also
// shows the total for all of them. The questions sit on EVO's orange, and each plan carries the shield
// from its card. Nothing typed here is stored or sent anywhere.
const pounds = (n) => `£${n.toLocaleString('en-GB', { maximumFractionDigits: 0 })}`;
const grouped = (digits) => digits.replace(/\B(?=(\d{3})+$)/g, ',');
const wholeNumber = (typed) => typed.replace(/\..*$/, '').replace(/\D/g, '').slice(0, 6);

function Figure({ saving, label }) {
  return (
    <p className={`savings__figure ${saving > 0 ? 'savings__figure--save' : ''}`}>
      <strong>
        {saving > 0 && `Save ${pounds(saving)}`}
        {saving < 0 && `${pounds(-saving)} more`}
        {saving === 0 && 'The same cost'}
      </strong>
      {label}
    </p>
  );
}

function Result({ plan, spend, homes }) {
  const monthly = combinedPrice('standard', plan.id);
  if (monthly == null) {
    return (
      <>
        <div className="savings__plan">
          <h4>{plan.name}</h4>
          <p>
            Includes repairs up to {pounds(plan.threshold)}. <Link href="/contact">Contact us</Link> for a price to compare.
          </p>
        </div>
        <p className="savings__figure">
          <strong>{plan.priceLabel}</strong>
        </p>
      </>
    );
  }
  const yearly = monthly * 12;
  const extra = overLimitCost(plan.id, spend);
  const saving = Math.round(spend - yearly - extra);
  return (
    <>
      <div className="savings__plan">
        <h4>{plan.name}</h4>
        {/* The total leads, so the plans are compared on everything they cost, not on the plan price. */}
        <p className="savings__cost">
          <strong>{pounds(yearly + extra)}</strong> total cost per home, per year
        </p>
        <p className="savings__parts">
          {pounds(yearly)} plan + around {pounds(extra)} for repairs between {pounds(plan.threshold)} and £2,500
        </p>
      </div>
      <Figure saving={saving} label="per home, per year" />
      {homes > 0 && (
        <Figure
          saving={saving * homes}
          label={`a year for ${homes.toLocaleString('en-GB')} ${homes === 1 ? 'property' : 'properties'}`}
        />
      )}
    </>
  );
}

export default function SavingsCheck() {
  const [value, setValue] = useState('');
  const [homesValue, setHomesValue] = useState('');
  const own = Number(value);
  const homes = Number(homesValue);
  const spend = own > 0 ? own : industryAverageSpend;
  return (
    <div className="savings">
      <div className="savings__ask">
        <h3>How much could you save?</h3>
        <p className="savings__average">
          The industry average spend on reactive repairs is around <strong>{pounds(industryAverageSpend)}</strong> per
          home, per year.
        </p>
        <label htmlFor="savings-spend">
          Enter your own average spend on reactive repairs per home, per year, without VAT, to see what you would save.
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
            value={grouped(value)}
            onChange={(e) => setValue(wholeNumber(e.target.value))}
          />
        </div>
        <label htmlFor="savings-homes">
          Enter the number of properties you manage, to see your total saving per year.
        </label>
        <div className="savings__input savings__input--count">
          <input
            id="savings-homes"
            className="input"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={7}
            value={grouped(homesValue)}
            onChange={(e) => setHomesValue(wholeNumber(e.target.value))}
          />
        </div>
      </div>
      <div className={`savings__answer ${homes > 0 ? 'savings__answer--total' : ''}`} aria-live="polite">
        <p className="savings__basis">
          {own > 0 ? `Based on your spend of ${pounds(own)}` : `Based on the industry average of ${pounds(spend)}`}
        </p>
        <ul className="savings__results">
          {plans.map((p) => (
            <li key={p.id} className={`plan-card3--${tiers[p.id]}`}>
              <Shield />
              <Result plan={p} spend={spend} homes={homes} />
            </li>
          ))}
        </ul>
        <p className="savings__note muted">
          This is an estimate per home, using our standard pricing excluding VAT. It assumes{' '}
          {repairsPerYear} repairs a year at the industry average spend. Based on EVO&rsquo;s own repairs data from 2024 to
          2026, {midSizeRepairs.percent}% of repairs cost between £500 and £1,000, at an average of{' '}
          {pounds(midSizeRepairs.averageCost)} each, and {largeRepairs.percent}% cost between £1,000 and £2,500, at an average
          of {pounds(largeRepairs.averageCost)} each. Other repairs over the plan limit, and work the plan does not cover, are
          not included and would be charged separately. {industryAverageSource}
        </p>
      </div>
    </div>
  );
}
