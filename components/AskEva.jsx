import Laptop from './Laptop';

// Homepage: the AI assistant inside the EVO MARS platform (Steve, 23 December 2026).
const QUESTIONS = [
  'Which homes have had the most repairs this year?',
  'Show me open damp and mould cases as a graph.',
  'Export last month\u2019s completed jobs to Excel.',
];

export default function AskEva() {
  return (
    <section className="section brand-panel brand-panel--sky" aria-labelledby="eva-title">
      <div className="container split-art">
        <div>
          <div className="eva-title">
            <img src="/images/brand/eva.svg" alt="" width="94" height="62" />
            <h2 id="eva-title">Ask Eva, our AI assistant</h2>
          </div>
          <p className="lead">
            Eva is built into the EVO MARS platform. Ask a question about your homes or repairs in everyday English and
            choose how you want the answer, from a short summary to a graph or an Excel file.
          </p>
          <p>You can also create your own dashboards, using the widgets and KPIs that matter to your organisation.</p>
        </div>
        <div className="eva-demo">
          <Laptop />
          <p className="eva-demo__label">Questions you could ask Eva</p>
          <ul className="eva-demo__list">
            {QUESTIONS.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
