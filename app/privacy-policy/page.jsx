import PageHero from '@/components/PageHero';
import Blocks from '@/components/Blocks';
import Tbc from '@/components/Tbc';
import { CookieSettings } from '@/components/CookieConsent';
import { StatsChoice } from '@/components/VisitorStats';
import { privacyPolicy } from '@/data/legal';

export const metadata = {
  title: 'Privacy policy | EVO',
  description:
    'How EVO collects, uses and stores personal data for residents, clients and contractors, and the rights you have over it.',
  alternates: { canonical: '/privacy-policy' },
  robots: { index: true, follow: true },
};

// The wording is in data/legal.js. It is a draft until EVO has checked it.

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        lead="How EVO collects, uses and stores personal data, and the rights you have over it."
        crumbs={[{ label: 'Privacy policy' }]}
      />
      <section className="section">
        <div className="container container--narrow">
          <article className="prose">
            {privacyPolicy.updated ? (
              <p className="note mb-3">Last updated {privacyPolicy.updated}.</p>
            ) : (
              <Tbc block>Draft for EVO to check. The date will be added once it is approved</Tbc>
            )}
            <Blocks body={privacyPolicy.body} />
            <div id="cookies" className="anchor">
              <Blocks body={privacyPolicy.cookies} />
              <CookieSettings />
              <Blocks body={privacyPolicy.vercel} />
              <StatsChoice />
            </div>
            <Blocks body={privacyPolicy.afterCookies} />
          </article>
        </div>
      </section>
    </>
  );
}
