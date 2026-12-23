import Link from 'next/link';
import ClosingCta from '@/components/ClosingCta';
import Figures from '@/components/Figures';
import PageHero from '@/components/PageHero';
import { complianceFigures } from '@/data/site';

export const metadata = {
  title: 'Compliance: statutory and regulatory | EVO',
  description:
    'EVO supports statutory compliance in homes and blocks, and holds the evidence housing providers need for regulatory compliance.',
  alternates: { canonical: '/compliance' },
};

export default function CompliancePage() {
  return (
    <>
      <PageHero
        eyebrow="Compliance"
        title="Compliance support for housing providers"
        lead="EVO carries out statutory checks in homes and blocks, and holds the evidence you need for regulatory compliance."
        crumbs={[{ label: 'Compliance' }]}
        art="evo-housing-association"
      />
      <section className="section" aria-labelledby="types-title">
        <div className="container">
          <h2 id="types-title">Two types of compliance</h2>
          <ul className="plan-boxes plan-boxes--2">
            <li>
              <Link href="/compliance/statutory" className="plan-box">
                <span className="plan-box__name">Statutory compliance</span>
                <span>
                  Safety checks, certificates and follow-on work for gas, electrics, alarms and shared areas. EVO
                  carries out the work.
                </span>
                <span className="plan-box__more">See statutory compliance</span>
              </Link>
            </li>
            <li>
              <Link href="/compliance/regulatory" className="plan-box">
                <span className="plan-box__name">Regulatory compliance</span>
                <span>
                  Consumer standards, Awaab&rsquo;s Law, Tenant Satisfaction Measures and the Housing Ombudsman. You
                  hold the duty, and EVO holds the evidence.
                </span>
                <span className="plan-box__more">See regulatory compliance</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <Figures items={complianceFigures} label="Compliance in numbers" />
      <ClosingCta />
    </>
  );
}
