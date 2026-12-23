import Link from 'next/link';
import PageHero from '@/components/PageHero';
import MailingListForm from '@/components/MailingListForm';
import ClosingCta from '@/components/ClosingCta';

export const metadata = {
  title: 'The EVO newsletter | EVO',
  description:
    'Subscribe to the monthly EVO newsletter for changes to housing regulation, what they mean for repairs and compliance, and news from EVO.',
  alternates: { canonical: '/insights/newsletters' },
};

// A sign-up page, and nothing else. Sam's call, 25 September.
//
// The first version listed all 34 back issues. They could not be linked, because every
// newsletter page on the current site returns a 500 — and a list you cannot click reads
// as broken however carefully the copy explains it. The answer is not a better
// explanation, it is not to list them: the page's job is to get the next issue into
// someone's inbox, and the back catalogue was never doing that job.
//
// The 34 old issue URLs still 301 here (next.config.mjs), so nothing 404s and a saved
// link lands somewhere sensible. data/newsletters.js keeps the record of what was
// published and when, which is where to start if EVO ever recovers the content from
// Mailchimp's campaign archive.

const COVERS = [
  'Changes to housing regulation',
  'What the changes mean for repairs and compliance',
  'News from EVO and the homes we look after',
];

export default function NewslettersPage() {
  return (
    <>
      <PageHero
        title="The EVO newsletter"
        crumbs={[{ href: '/insights', label: 'Insights' }, { label: 'Newsletter' }]}
      />

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <h2 style={{ fontSize: '1.5rem' }}>Subscribe</h2>
              <p>Get our newsletter by email once a month. You can unsubscribe at any time, and we will not share your details.</p>
              <MailingListForm cta="Subscribe" />
            </div>

            <div className="card card--grey">
              <h2 style={{ fontSize: '1.5rem' }}>What&rsquo;s included</h2>
              <ul className="tick-list mb-0">
                {COVERS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-4 mb-0">
            You can also read our latest articles in{' '}
            <Link href="/insights" className="text-link">
              Insights
            </Link>
            .
          </p>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
