import Link from 'next/link';
import Illustration from './Illustration';

// Homepage: the two kinds of compliance. Statutory is work EVO does; regulatory is a duty
// that stays with the landlord, where EVO holds the evidence.
export default function ComplianceBand() {
  return (
    <section className="section brand-panel brand-panel--left" aria-labelledby="compliance-title">
      <div className="container">
        <h2 id="compliance-title" className="one-line-title">
          Statutory and regulatory compliance
        </h2>
      </div>
      <div className="container split-art split-art--top">
        <div>
          <h3>Statutory: we do the work</h3>
          <p>
            Gas safety and boiler servicing, electrical inspections (EICRs), portable appliance testing, and smoke and
            heat alarms. We inspect, certify and complete any follow-on repairs.
          </p>
          <h3>Regulatory: you hold the duty, we hold the proof</h3>
          <p>
            We keep dated records of every repair to support your reporting on the consumer standards, Tenant
            Satisfaction Measures, Awaab&rsquo;s Law and complaints to the Ombudsman.
          </p>
          <Link href="/compliance" className="btn btn-primary">
            How we support compliance
          </Link>
        </div>
        <Illustration name="evo-what-we-do" size={460} />
      </div>
    </section>
  );
}
