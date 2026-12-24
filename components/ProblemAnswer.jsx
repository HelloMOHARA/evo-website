// Homepage: the challenges providers face, and what EVO does about each one. Above the plans, on
// the same blue panel as "Ask EVA" (Steve, 24 December 2026).
const CHALLENGES = [
  {
    challenge: 'Repair records are spread across several systems',
    answer: 'Every repair, certificate and complaint is held in one place, with dates and photographs, ready for audit.',
  },
  {
    challenge: 'Reliable contractors are hard to find and manage',
    answer: 'EVO vets the trades, books the visits and manages each job from the report to completion.',
  },
  {
    challenge: 'Repair costs are difficult to predict',
    answer: 'You pay one fixed monthly price per property, with no limit on the number of repairs in your plan.',
  },
  {
    challenge: 'Some repairs need a second visit',
    answer: 'Work carries a 12-month warranty. If a repair is not right, EVO arranges the return visit.',
  },
];

export default function ProblemAnswer() {
  return (
    <section className="section brand-panel brand-panel--sky" aria-labelledby="answer-title">
      <div className="container">
        <div className="section-head">
          <h2 id="answer-title">The challenges housing providers face, and how EVO helps</h2>
        </div>
        <dl className="challenges">
          {CHALLENGES.map((c) => (
            <div key={c.challenge}>
              <dt>{c.challenge}</dt>
              <dd>{c.answer}</dd>
            </div>
          ))}
        </dl>
        <p className="lead mt-3 mb-0">
          EVO provides the technology and carries out the work. We manage the whole repair journey, from the
          resident&rsquo;s first report to the completed job and their feedback.
        </p>
      </div>
    </section>
  );
}
