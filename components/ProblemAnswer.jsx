// Homepage: the challenges providers face, and what EVO does about each one.
const CHALLENGES = [
  {
    challenge: 'Repairs records are spread across several systems',
    answer: 'Every repair, certificate and complaint is held in one place, with dates and photographs, ready for audit.',
  },
  {
    challenge: 'Reliable contractors are hard to find and manage',
    answer: 'EVO vets the trades, books the visits and manages each job from the report to completion.',
  },
  {
    challenge: 'Repairs costs are difficult to predict',
    answer: 'You pay one fixed monthly price per property, with no limit on the number of repairs in your plan.',
  },
  {
    challenge: 'Some repairs need a second visit',
    answer: 'Work carries a 12-month warranty. If a repair is not right, EVO arranges the return visit.',
  },
];

export default function ProblemAnswer() {
  return (
    <section className="section" aria-labelledby="answer-title">
      <div className="container">
        <div className="section-head section-head--full">
          <h2 id="answer-title">The challenges housing providers face, and how EVO helps</h2>
          <p className="lead">
            EVO provides the technology and carries out the work. Our turnkey service covers each repair from the first
            report to the completed job, including resident feedback.
          </p>
        </div>
        <dl className="challenges">
          {CHALLENGES.map((c) => (
            <div key={c.challenge}>
              <dt>{c.challenge}</dt>
              <dd>{c.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
