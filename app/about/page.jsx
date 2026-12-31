import ClosingCta from '@/components/ClosingCta';
import Illustration from '@/components/Illustration';
import PageHero from '@/components/PageHero';
import Team from '@/components/Team';

export const metadata = {
  title: 'About EVO | Repairs for landlords who care',
  description:
    'EVO was developed for landlords who care. Read why we do it, and meet the board and the team behind our repairs service for housing providers.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="For landlords who care"
        lead="EVO was developed for landlords who want to make a real difference to their residents’ lives, and to give them and their families a safe, decent home for the long term."
        crumbs={[{ label: 'About' }]}
        art="evo-hero-home"
      />

      <section className="section section--snug" id="why-we-do-it" aria-labelledby="why-title">
        <div className="container split-art split-art--left">
          <div>
            <h2 id="why-title">Why we do it</h2>
            <p>
              Everybody deserves to live in a safe, secure and decent home, and children need the best opportunity to
              succeed in life. We care about that, and it is why EVO exists.
            </p>
            <p>
              Repairs have been managed in much the same way for 30 years, mainly by email and phone. We believe there
              is a better, modern way that keeps the resident at the heart of the service.
            </p>
            <p className="mb-0">
              Our mission is to make repairs simple, convenient and transparent, with regular updates and feedback for
              everyone involved.
            </p>
          </div>
          <Illustration name="evo-closing" size={400} />
        </div>
      </section>

      <section className="section section--follows section--snug" id="who-we-are" aria-labelledby="who-title">
        <div className="container">
          <h2 id="who-title">Who we are</h2>
          <p>
            EVO was founded in London in 2018. Our team brings together experience in property, trades, housing and
            technology.
          </p>
          <Team />
        </div>
      </section>

      <section className="section section--grey" aria-labelledby="members-title">
        <div className="container">
          <h2 id="members-title">PropTech Peer Group</h2>
          <p>
            EVO is a member of the PropTech Peer Group, which helps established housing providers use technology from
            innovative businesses to solve problems. The group works closely with the Social Housing Roundtable to bring
            housing organisations and technology businesses together.
          </p>
          <img
            className="member-logo"
            src="/images/logos/memberships/proptech-peer-group.png"
            alt="PropTech Peer Group"
            width="525"
            height="366"
            loading="lazy"
          />
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
