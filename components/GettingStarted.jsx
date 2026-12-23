// How it works: how a client usually starts, as one timeline.
const STEPS = [
  ['Agree', 'We agree the homes, the scope and the success criteria with you.'],
  ['Pilot', 'The service runs on those homes for 6 to 12 months.'],
  ['Review', 'Towards the end, we review the KPIs together against the success criteria.'],
  ['Decide', 'You decide whether to move the rest of your homes to EVO.'],
  ['Move', 'All homes move together, or in stages. For example, 1,000 homes a year alongside your own trades team.'],
];

export default function GettingStarted() {
  return (
    <section className="section" aria-labelledby="start-title">
      <div className="container">
        <div className="section-head">
          <h2 id="start-title">Most clients start with a pilot of 6 to 12 months</h2>
          <p className="lead">
            A pilot lets you and your residents try the service on a group of your homes first. We agree what success
            looks like at the start, and review the results with you before you decide what happens next.
          </p>
        </div>
        <ol className="timeline">
          {STEPS.map(([k, v]) => (
            <li key={k}>
              <h3>{k}</h3>
              <p>{v}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
