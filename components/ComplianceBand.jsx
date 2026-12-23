import Link from 'next/link';
import { ShieldIcon, LedgerIcon } from './Icons2';

// Homepage: the two kinds of compliance. Statutory is work EVO does; regulatory is a duty
// that stays with the landlord, where EVO holds the evidence.
export default function ComplianceBand() {
  return (
    <section className="section ev3-compliance" aria-labelledby="compliance-title">
      <div className="container">
        <div className="section-head">
          <h2 id="compliance-title">
            Two kinds of compliance. We help with <span className="hl">both</span>.
          </h2>
          <p className="lead mb-0">
            Statutory compliance covers a resident&rsquo;s home or block. Regulatory compliance covers consumer
            standards, tenant satisfaction, repairs and maintenance performance, and complaints handling.
          </p>
        </div>

        <div className="ev3-comp-halves">
          <div className="ev3-comp ev3-comp--ours">
            <span className="ev3-comp-icon" aria-hidden="true">
              <ShieldIcon />
            </span>
            <span className="ev3-comp-k">Statutory</span>
            <h3>We do the work.</h3>
            <p className="mb-0">
              Gas safety and boiler servicing, EICRs, PAT, smoke and heat alarms. Inspection, certification and the
              remedials, by the same trades who do your repairs.
            </p>
          </div>

          <div className="ev3-comp ev3-comp--yours">
            <span className="ev3-comp-icon" aria-hidden="true">
              <LedgerIcon />
            </span>
            <span className="ev3-comp-k">Regulatory</span>
            <h3>You hold the duty. We hold the proof.</h3>
            <p className="mb-0">
              Consumer standards, Tenant Satisfaction Measures, Awaab&rsquo;s Law and the Ombudsman. The duty never
              transfers. The evidence trail is what changes.
            </p>
          </div>
        </div>

        <p className="mb-0 mt-3">
          <Link href="/compliance" className="text-link">
            How we handle statutory and regulatory compliance
          </Link>
        </p>
      </div>
    </section>
  );
}
