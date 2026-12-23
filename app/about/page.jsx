import Image from 'next/image';
import Link from 'next/link';
import ClosingCta from '@/components/ClosingCta';
import Illustration from '@/components/Illustration';
import Laptop from '@/components/Laptop';
import PageHero from '@/components/PageHero';
import Team from '@/components/Team';

export const metadata = {
  title: 'About EVO | Repairs for landlords who care',
  description:
    'EVO was developed for landlords who care. Read why we do it, how the EVO apps and dashboard work together, and meet the board and team.',
  alternates: { canonical: '/about' },
};

const PRODUCTS = [
  {
    name: 'EVO Living App',
    who: 'For residents',
    body: 'Residents report a repair in under 30 seconds, choose their own appointment and follow its progress.',
    img: '/images/app/living-app-home-framed.webp',
    alt: 'The EVO Living App home screen',
  },
  {
    name: 'EVO Trades App',
    who: 'For tradespeople',
    body: 'Tradespeople accept local jobs that fit their own calendar, with no quotes for standard work and no invoices to raise.',
    img: '/images/app/trades-app-home-framed.webp',
    alt: 'The EVO Trades App home screen',
  },
  {
    name: 'EVO Dashboard (MARS)',
    who: 'For landlords',
    body: 'Landlords see every repair, certificate and property record in one place, updated as the work happens.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About EVO"
        title="For landlords who care"
        lead="EVO was developed for landlords who want to make a real difference to their residents’ lives, and to give them and their families a safe, decent home for the long term."
        crumbs={[{ label: 'About' }]}
        art="evo-hero-home"
      />

      <section className="section" id="why-we-do-it" aria-labelledby="why-title">
        <div className="container split-art">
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

      <section className="section section--grey" id="how-we-do-it" aria-labelledby="how-title">
        <div className="container">
          <h2 id="how-title">How we do it</h2>
          <p>
            EVO links technology, workflows and automation in one service. It puts the resident first, and makes work
            easier for the tradespeople who carry out the repairs.
          </p>
          <ul className="products">
            {PRODUCTS.map((p) => (
              <li key={p.name} className="card">
                <div className="products__pic">
                  {p.img ? (
                    <Image src={p.img} alt={p.alt} width={652} height={1271} sizes="180px" />
                  ) : (
                    <Laptop sizes="320px" />
                  )}
                </div>
                <h3>{p.name}</h3>
                <p>
                  <strong>{p.who}</strong>
                </p>
                <p className="mb-0">{p.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 mb-0">
            <Link href="/how-it-works" className="text-link">
              See how it works
            </Link>
          </p>
        </div>
      </section>

      <section className="section" id="who-we-are" aria-labelledby="who-title">
        <div className="container">
          <div className="split-art">
            <div>
              <h2 id="who-title">Who we are</h2>
              <p className="mb-0">
                EVO was founded in London in 2018. Our team brings together experience in property, trades, housing and
                technology.
              </p>
            </div>
            <Illustration name="evo-team-group" size={440} />
          </div>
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
