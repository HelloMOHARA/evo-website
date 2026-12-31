import Illustration from './Illustration';
import Laptop from './Laptop';

// Homepage: the challenges providers face, and what EVO does about each one. Above the plans, as
// cards in the style of the sectors page on the original evo-pm.com, where the picture stands
// over the top edge of its card (Steve, 24 December 2026). The pictures are decorative: each one
// repeats its heading.
const CHALLENGES = [
  {
    picture: (
      <div className="challenges__laptop">
        <Laptop alt="" sizes="200px" />
      </div>
    ),
    challenge: 'Repair records are spread across several systems',
    answer: 'Every repair, certificate and complaint is held in one place, with dates and photographs, ready for audit.',
  },
  {
    picture: <Illustration name="evo-contractor" size={170} />,
    challenge: 'Good contractors are hard to find',
    answer: 'EVO vets the trades, books the visits and manages each job from the report to completion.',
  },
  {
    picture: <Illustration name="evo-cost-graph" size={170} />,
    challenge: 'Repair costs are difficult to predict',
    answer: 'You pay one fixed monthly price per property, with no limit on the number of repairs in your plan.',
  },
  {
    picture: <Illustration name="evo-second-visit" size={170} />,
    challenge: 'Some repairs need a second visit',
    answer: 'Work carries a 12-month warranty. If a repair is not right, EVO arranges the return visit.',
  },
];

export default function ProblemAnswer() {
  return (
    <section className="section section--leads" aria-labelledby="answer-title">
      <div className="container">
        <div className="section-head">
          <h2 id="answer-title">The challenges housing providers face, and how EVO helps</h2>
        </div>
        <ul className="challenges">
          {CHALLENGES.map((c) => (
            <li key={c.challenge}>
              {c.picture}
              <h3>{c.challenge}</h3>
              <p>{c.answer}</p>
            </li>
          ))}
        </ul>
        <p className="challenges__summary mt-3 mb-0">
          EVO provides the technology and carries out the work. We manage the whole repair journey, from the
          resident&rsquo;s first report to the completed job and their feedback.
        </p>
      </div>
    </section>
  );
}
