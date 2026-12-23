import Link from 'next/link';
import VimeoFacade from './VimeoFacade';
import { explainerVideo } from '@/data/testimonials';

// EVO's animated explainer, the same film as on the current evo-pm.com homepage. Nothing
// loads from Vimeo until someone presses play.
export default function ExplainerVideo() {
  return (
    <section className="section" aria-labelledby="explainer-title">
      <div className="container explainer">
        <div>
          <h2 id="explainer-title">See how EVO works in under two minutes</h2>
          <p>Our short film shows how EVO brings residents, landlords and tradespeople together on every repair.</p>
          <Link href="/how-it-works" className="text-link">
            How it works
          </Link>
        </div>
        <VimeoFacade {...explainerVideo} rounded posterHasPlay />
      </div>
    </section>
  );
}
