import { PlanBoxes } from './PlanBoxes';
import { vatNote } from '@/data/plans';

// The three plans, each with its all-in monthly price (Managed Technology plus the plan),
// worked out from data/plans.js. The detail lives on /pricing.
export default function PlansTeaser({
  grey = true,
  headline = 'One fixed price per home. Choose your level of cover.',
}) {
  return (
    <section className={`section ${grey ? 'section--grey' : ''}`} aria-labelledby="plans-teaser-title">
      <div className="container">
        <div className="section-head">
          <h2 id="plans-teaser-title">{headline}</h2>
        </div>
        <PlanBoxes />
        <p className="small muted mt-2 mb-0">{vatNote}</p>
      </div>
    </section>
  );
}
