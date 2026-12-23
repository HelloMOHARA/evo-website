import Image from 'next/image';
import Figures from '@/components/Figures';
import LogoCarousel from '@/components/LogoCarousel';
import ExplainerVideo from '@/components/ExplainerVideo';
import WhyNow from '@/components/WhyNow';
import ProblemAnswer from '@/components/ProblemAnswer';
import PlansTeaser from '@/components/PlansTeaser';
import ProofBlock from '@/components/ProofBlock';
import ResidentVideo from '@/components/ResidentVideo';
import ComplianceBand from '@/components/ComplianceBand';
import GettingStarted from '@/components/GettingStarted';
import ClosingCta from '@/components/ClosingCta';
import { clientLogos, withFiles } from '@/data/logos';
import { complianceFigures } from '@/data/site';

export const metadata = {
  title: 'EVO | Fully managed, technology-led repairs for housing providers',
  description:
    'EVO works in partnership with housing providers to deliver high-quality repairs through fixed-price subscription plans, with a 12-month warranty.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <p className="eyebrow">Fully managed repairs for housing landlords</p>
            <h1>A fully managed, technology-led repair service for housing providers</h1>
            <p className="lead mb-0">
              EVO works in partnership with housing providers to transform repairs and maintenance services. We deliver
              high-quality repairs through fixed-price subscription plans, improving resident communication and
              satisfaction while protecting your budget.
            </p>
          </div>
          <div className="home-hero__side">
            <Image
              className="home-hero__photo"
              src="/images/photos/evo-resident-living-app.webp"
              alt="An EVO team member showing a resident how to report a repair on the Living App"
              width={1400}
              height={933}
              priority
              sizes="(min-width: 960px) 46vw, 92vw"
            />
            <img
              className="home-hero__awards"
              src="/images/awards/award-badges-interim.png"
              alt="Housing Executive Awards 2025 winner, with IDS. Housing Digital Innovation Awards 2024 winner, with B&amp;D Reside."
              width="684"
              height="99"
            />
          </div>
        </div>
      </section>

      <Figures />

      <section className="ev3-logoband" id="clients" aria-labelledby="clients-title">
        <div className="container">
          <h2 id="clients-title" className="ev3-logoband-hd">
            Trusted by housing providers and institutional landlords
          </h2>
          <LogoCarousel logos={withFiles(clientLogos)} label="Clients" />
        </div>
      </section>

      <ExplainerVideo />
      <WhyNow />
      <PlansTeaser />
      <ProblemAnswer />
      <ProofBlock />
      <ResidentVideo />
      <ComplianceBand />
      <Figures items={complianceFigures} label="Compliance in numbers" />
      <GettingStarted />
      <ClosingCta />
    </>
  );
}
