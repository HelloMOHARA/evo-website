import Link from 'next/link';
import Illustration from './Illustration';
import { cta } from '@/data/site';

// The one closing block for every page, matching the block above the footer on the
// original evo-pm.com: invitation on the left, EVO's own drawing on the right.
export default function ClosingCta() {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="container closing__grid">
        <div className="closing__copy">
          <p className="closing__strap">For landlords who care</p>
          <h2 id="closing-title">Discover the benefits of using EVO today</h2>
          <p>
            Our experts are happy to provide a free demonstration of the apps and the EVO MARS platform, to highlight the benefits
            they could bring to you and your residents.
          </p>
          <Link href={cta.contact.href} className="btn btn-slate">
            Get in touch
          </Link>
        </div>
        <Illustration name="evo-closing" size={520} className="closing__art" />
      </div>
    </section>
  );
}
