import PlanCards from './PlanCards';
import SavingsCheck from './SavingsCheck';
import { vatNote } from '@/data/plans';

// The three plans, each with its all-in monthly price (Managed Technology plus the plan),
// worked out from data/plans.js. The detail lives on /pricing.
export default function PlansTeaser({
  grey = true,
  headline = 'Fixed-price subscription plans',
}) {
  return (
    <section className={`section ${grey ? 'section--grey' : ''}`} aria-labelledby="plans-teaser-title">
      <div className="container">
        <div className="section-head">
          <h2 id="plans-teaser-title">{headline}</h2>
          <p className="lead">
            Our plans cover most of the repairs and maintenance needed in social housing. You pay one fixed price per
            home each month, with no limit on the number of repairs in your plan. Choose the level of cover that suits
            your homes.
          </p>
        </div>
        <PlanCards />
        <p className="small muted center plans-note mt-2 mb-0">{vatNote}</p>
        <SavingsCheck />
      </div>
    </section>
  );
}
