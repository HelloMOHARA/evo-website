import Link from 'next/link';
import { notFound } from 'next/navigation';
import ClosingCta from '@/components/ClosingCta';
import PageHero from '@/components/PageHero';
import {
  addons,
  combinedPrice,
  commonToAllPlans,
  communalBlockCharge,
  coverSlugs,
  formatPrice,
  managedTechnologyFeatures,
  orgTypes,
  plans,
  scopeFor,
} from '@/data/plans';

// One page per plan and per optional cover, all built from data/plans.js.
export const dynamicParams = false;
export const generateStaticParams = () => Object.values(coverSlugs).map((slug) => ({ slug }));

function find(slug) {
  const id = Object.keys(coverSlugs).find((k) => coverSlugs[k] === slug);
  return { plan: plans.find((p) => p.id === id), addon: addons.find((a) => a.id === id) };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { plan, addon } = find(slug);
  const item = plan || addon;
  if (!item) return {};
  return {
    title: `${item.name} | EVO plans and pricing`,
    description: plan
      ? `${plan.name}: a fixed monthly price per home for repairs up to £${plan.threshold.toLocaleString('en-GB')} plus VAT each. ${plan.coverage}.`
      : addon.summary,
    alternates: { canonical: `/pricing/${slug}` },
  };
}

function PlanBody({ plan }) {
  return (
    <>
      <section className="section">
        <div className="container">
          <h2>Repairs covered</h2>
          <p>
            {plan.id === 'home500'
              ? 'Open a category to see what Home 500 covers, and which repairs need Home 1000 or Home Trust.'
              : `${plan.name} covers every repair listed here, up to £${plan.threshold.toLocaleString('en-GB')} plus VAT each.`}
          </p>
          <div className="accordion mt-2">
            {scopeFor(plan.id).map((c) => (
              <details key={c.category}>
                <summary>{c.category}</summary>
                <div className="accordion__body">
                  <ul className="tick-list tick-list--compact tick-list--cols">
                    {c.covered.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  {c.notCovered.length > 0 && (
                    <div className="not-covered">
                      <strong>Covered from Home 1000 upwards</strong>
                      <ul>
                        {c.notCovered.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </details>
            ))}
          </div>
          <p className="muted mt-2 mb-0">{commonToAllPlans}</p>
        </div>
      </section>
      <section className="section section--grey">
        <div className="container">
          <h2>Included in the monthly price</h2>
          <div className="grid-3 mt-2">
            {managedTechnologyFeatures.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <ul className="tick-list tick-list--compact mb-0">
                  {g.items.map((i) => {
                    const text = typeof i === 'string' ? i : i.text;
                    return <li key={text}>{text}</li>;
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function CoverBody({ addon }) {
  return (
    <>
      <section className="section">
        <div className="container">
          <h2>What is included</h2>
          <ul className="tick-list mt-2">
            {addon.includes.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          {addon.note && <p className="muted mb-0">{addon.note}</p>}
        </div>
      </section>
      <section className="section section--grey">
        <div className="container container--narrow">
          <h2>The detail</h2>
          <div className="accordion mt-2">
            {addon.detail.map((d) => (
              <details key={d.title}>
                <summary>{d.title}</summary>
                <div className="accordion__body">
                  {d.body && <p>{d.body}</p>}
                  {d.items && (
                    <ul className="tick-list tick-list--compact">
                      {d.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default async function CoverPage({ params }) {
  const { slug } = await params;
  const { plan, addon } = find(slug);
  if (!plan && !addon) notFound();
  const item = plan || addon;
  const price = plan ? combinedPrice(orgTypes[0].id, plan.id) : orgTypes[0].addons[addon.id];
  return (
    <>
      <PageHero
        eyebrow={plan ? 'Repair plan' : 'Optional cover'}
        title={item.name}
        lead={plan ? plan.summary : addon.summary}
        crumbs={[{ href: '/pricing', label: 'Plans and pricing' }, { label: item.name }]}
      >
        <p className="cover-price">
          {price == null ? (
            plan.priceLabel
          ) : (
            <>
              {formatPrice(price)} <small>per home, per month, plus VAT</small>
            </>
          )}
        </p>
        {addon?.id === 'communal' && (
          <p>
            Plus {formatPrice(communalBlockCharge.amount)} {communalBlockCharge.per}, plus VAT.
          </p>
        )}
        <p className="mb-0">
          {plan && <strong>{plan.coverage}. </strong>}
          <Link href="/pricing" className="text-link">
            All plans and prices
          </Link>
        </p>
      </PageHero>
      {plan ? <PlanBody plan={plan} /> : <CoverBody addon={addon} />}
      <ClosingCta />
    </>
  );
}
