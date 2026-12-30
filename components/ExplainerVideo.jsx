import VimeoFacade from './VimeoFacade';
import { explainerVideo } from '@/data/testimonials';

// EVO's animated explainer, laid out as on the original evo-pm.com: a small video over the edge
// of a grey panel. Nothing loads from Vimeo until someone presses play.
export default function ExplainerVideo() {
  return (
    <section className="section" aria-labelledby="explainer-title">
      <div className="container explainer">
        <VimeoFacade {...explainerVideo} posterHasPlay />
        <div>
          <h2 id="explainer-title">Watch our explainer video</h2>
          <p className="mb-0">
            Our short video shows how EVO brings residents, landlords and tradespeople together on every repair.
          </p>
        </div>
      </div>
    </section>
  );
}
