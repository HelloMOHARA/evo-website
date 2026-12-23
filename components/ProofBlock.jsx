import Link from 'next/link';
import Image from 'next/image';
import { caseStudies } from './CaseStudyCards';
import Tbc from './Tbc';

// Homepage proof. Client and resident quotes live on the case studies page, not here.
export default function ProofBlock() {
  return (
    <section className="section section--grey" aria-labelledby="proof-title">
      <div className="container">
        <div className="section-head">
          <h2 id="proof-title">Working with social landlords across London</h2>
        </div>
        <div className="ev3-proof">
          {caseStudies.map((c) => (
            <article className="ev3-proof-card" key={c.id}>
              <Link href={c.href} className="ev3-proof-media" tabIndex={-1} aria-hidden="true">
                <Image src={c.image} alt="" width={1200} height={800} sizes="(min-width: 900px) 46vw, 100vw" />
              </Link>
              <div className="ev3-proof-body">
                <h3>{c.client}</h3>
                <p className="ev3-proof-stat">
                  <strong>{c.stat.value}</strong>
                  <span>{c.stat.label}</span>
                </p>
                <p className="ev3-proof-sum">
                  {c.summary} {c.tbc && <Tbc>{c.tbc}</Tbc>}
                </p>
                <Link href={c.href} className="text-link">
                  Read the {c.short} case study
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
