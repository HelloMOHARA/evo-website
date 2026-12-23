import Link from 'next/link';
import Illustration from './Illustration';

// Homepage: what EVO does, before the plans and prices. Based on the "What we do" text on the
// original evo-pm.com (Steve, 23 December 2026).
export default function WhatWeDo() {
  return (
    <section className="section brand-panel brand-panel--left" aria-labelledby="what-title">
      <div className="container split-art">
        <div>
          <h2 id="what-title">What we do</h2>
          <p className="lead">
            EVO brings together property professionals, skilled trades and simple technology to manage the entire repair
            journey for you.
          </p>
          <p>
            Residents report a repair on their phone and choose an appointment that suits them. We match the job to a
            qualified tradesperson, check the finished work and ask the resident how it went. You can follow every step
            as it happens.
          </p>
          <Link href="/how-it-works" className="btn btn-primary">
            How it works
          </Link>
        </div>
        <Illustration name="evo-tracking" size={480} />
      </div>
    </section>
  );
}
