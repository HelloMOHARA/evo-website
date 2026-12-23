import Link from 'next/link';
import Illustration from './Illustration';

// Homepage: why repairs matter to a provider's regulatory grade.
// The grades and what they are judged against come from the Regulator of Social Housing's
// consumer standards. No claim is made about how much weight repairs carry.
export default function WhyNow() {
  return (
    <section className="grade" aria-labelledby="whynow-title">
      <div className="container grade__grid">
        <div>
          <h2 id="whynow-title">Repairs have a direct effect on a housing provider&rsquo;s performance and grading</h2>
          <p className="lead">
            The Regulator of Social Housing grades landlords from C1 to C4 against its consumer standards. The repairs
            service, the condition of homes and the way complaints are handled are all part of those standards.
          </p>
          <p className="grade__date">
            <strong>Awaab&rsquo;s Law phase 2</strong> came into force on 30 November 2026. Fixed timescales now apply
            to more hazards than damp and mould.
          </p>
          <Link href="/compliance" className="text-link">
            How EVO supports compliance
          </Link>
        </div>
        <Illustration name="evo-housing-association" size={480} className="grade__art" />
      </div>
    </section>
  );
}
