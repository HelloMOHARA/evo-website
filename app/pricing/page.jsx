import Link from 'next/link';
import ClosingCta from '@/components/ClosingCta';
import PageHero from '@/components/PageHero';
import { PlanBoxes, CoverBoxes } from '@/components/PlanBoxes';
import JsonLd, { faqJsonLd } from '@/components/JsonLd';
import { pricingFaqs, vatNote } from '@/data/plans';

export const metadata = {
  title: 'EVO plans and pricing | Fixed-price repairs per home',
  description:
    'EVO provides its repairs service through a fixed-price subscription. Compare Home 500, Home 1000 and Home Trust, priced per home per month, plus VAT.',
  alternates: { canonical: '/pricing' },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Plans and pricing"
        title="A repairs service on a fixed-price subscription"
        lead="Choose a plan that covers repairs up to a set value. EVO manages each repair from the digital report to completion, and all work has a 12-month warranty."
        crumbs={[{ label: 'Plans and pricing' }]}
      >
        <p className="mb-0">
          You have certainty over your budget. If a contractor lets you down or a repair is not right, EVO takes on the
          work of putting it right.
        </p>
      </PageHero>

      <section className="section" aria-labelledby="plans-title">
        <div className="container">
          <h2 id="plans-title">Choose your plan</h2>
          <p className="full-line">
            One fixed monthly fee per property, with no limit on the number of repairs in your plan, so your costs stay
            the same even when repair volumes rise.
          </p>
          <PlanBoxes detail />
          <p className="muted mt-2 mb-0">Each price includes the EVO technology, the helpdesk and your repair plan.</p>
        </div>
      </section>

      <section className="section section--grey" aria-labelledby="cover-title">
        <div className="container">
          <h2 id="cover-title">Optional cover</h2>
          <p>Add any of these to your plan.</p>
          <CoverBoxes />
          <h3 className="mt-3 notes-title">Notes</h3>
          <ul className="muted notes mb-0">
            <li>{vatNote}</li>
            <li>Plan thresholds are the total cost of labour and materials per repair, excluding VAT.</li>
            <li>Coverage percentages are typical and depend on the age and condition of the stock.</li>
            <li>
              All repairs are on a like-for-like basis. Plans exclude major renewals, structural repairs, boiler
              replacements, rewires, roofing works, damp and mould remediation, and planned investment programmes.
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="pricing-faq-title">
        <div className="container container--narrow">
          <h2 id="pricing-faq-title">Questions about plans and pricing</h2>
          <div className="accordion mt-2">
            {pricingFaqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <div className="accordion__body">
                  <p>{f.a}</p>
                  {f.link && (
                    <Link href={f.link.href} className="text-link">
                      {f.link.label}
                    </Link>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ClosingCta />
      <JsonLd data={faqJsonLd(pricingFaqs)} />
    </>
  );
}
