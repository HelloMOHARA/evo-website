import Image from 'next/image';
import Link from 'next/link';
import AppBadges from '@/components/AppBadges';
import ClosingCta from '@/components/ClosingCta';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import PhoneJourney from '@/components/PhoneJourney';
import Photo from '@/components/Photo';
import Quote from '@/components/Quote';
import Tbc from '@/components/Tbc';
import { apps, contact } from '@/data/site';
import { testimonials } from '@/data/testimonials';

export const metadata = {
  title: 'Residents: report a repair | EVO',
  description:
    'Report a repair in the EVO Living App in under 30 seconds, or by phone, email, WhatsApp or SMS. Find guides, FAQs and advice on damp and mould.',
  alternates: { canonical: '/residents' },
};

const tel = (n) => `tel:${n.replace(/\s/g, '')}`;

const STEPS = [
  {
    title: 'Tell us what is wrong',
    body: 'Choose the type of problem, describe it and add a photo.',
    img: '/images/guides/living-app-step-2.webp',
    w: 420,
    h: 872,
    alt: 'The Report a Problem screen, with categories such as plumbing, heating and electrics',
    tap: [30, 19],
  },
  {
    title: 'Pick a time that suits you',
    body: 'Choose the times when you will be at home.',
    img: '/images/guides/living-app-step-5.webp',
    w: 420,
    h: 872,
    alt: 'The Choose your Time-slots screen, with three appointment times',
    tap: [60, 56],
  },
  {
    title: 'See who is coming',
    body: 'Find out who will visit and follow them on the map.',
    img: '/images/guides/living-app-step-8.webp',
    w: 420,
    h: 876,
    alt: 'A map showing the tradesperson on the way to the home',
  },
  {
    title: 'Tell us how it went',
    body: 'Rate the repair, or tell us if something still needs attention.',
    art: (
      <div className="journey__stars" aria-hidden="true">
        ★★★★★
      </div>
    ),
  },
];

const GUIDES = [
  ['/how-to-guides/using-the-evo-living-app', 'How to use the app', '/images/guides/cover-living-app.jpg'],
  ['/how-to-guides/reporting-an-emergency', 'How to report an emergency', '/images/guides/cover-emergencies.jpg'],
  ['/faqs/residents', 'FAQs', null],
];

// General published advice on condensation. It makes no claims about EVO's service.
const DAMP_TIPS = [
  'Open a window or use the extractor fan when cooking, showering or drying clothes',
  'Keep the kitchen or bathroom door closed while the room is in use, and for a while after',
  'Keep a small gap between furniture and outside walls so air can move',
  'Wipe condensation off windows and sills in the morning',
  'In cold weather, keep low heating on rather than using short bursts of high heat',
  'Keep air bricks, window vents and extractor fans clear',
];

export default function ResidentsPage() {
  const ways = [
    ['phone', 'Phone', <a key="p" href={tel(contact.residentPhone)}>{contact.residentPhone}</a>],
    ['mail', 'Email', <a key="e" href={`mailto:${contact.residentEmail}`}>{contact.residentEmail}</a>],
    ['chat', 'WhatsApp', contact.whatsappNumber],
    ['phoneApp', 'SMS', <a key="s" href={`sms:${contact.smsNumber.replace(/\s/g, '')}`}>{contact.smsNumber}</a>],
  ];
  return (
    <>
      <PageHero
        eyebrow="Residents"
        title="Report a repair in under 30 seconds"
        lead="EVO puts residents at the heart of every repair. Report a problem in the EVO Living App at any time, and choose an appointment that suits you."
        crumbs={[{ label: 'Residents' }]}
        art="evo-tracking"
      >
        <AppBadges app="living" />
        <p className="mt-2 mb-0">
          New to the app?{' '}
          <a href={apps.living.registration} className="text-link" target="_blank" rel="noopener noreferrer">
            Register here
          </a>
        </p>
      </PageHero>

      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <h2 id="steps-title">How it works</h2>
          <PhoneJourney steps={STEPS} />
          <p className="mt-3 mb-0">
            <a href="/downloads/how-to-use-the-evo-living-app.pdf" className="text-link">
              Download the step-by-step guide (PDF)
            </a>{' '}
            <Tbc>confirm this is the latest guide</Tbc>
          </p>
        </div>
      </section>

      <section className="section section--grey" id="support" aria-labelledby="support-title">
        <div className="container">
          <div className="ev3-split">
            <div>
              <h2 id="support-title">Support and other ways to report</h2>
              <p>
                Help is available if you would like support to download, register or use the app. You can also report a
                repair in any of these ways.
              </p>
              <ul className="ways">
                {ways.map(([icon, label, value]) => (
                  <li key={label}>
                    <Icon name={icon} size={22} />
                    <span>
                      <strong>{label}</strong>
                      {value}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mb-0">
                The helpdesk is open {contact.helpdeskHours}. Emergencies are answered by phone 24 hours a day.
              </p>
            </div>
            <Photo
              src="/images/photos/evo-team-member-helping-resident.webp"
              alt="A resident using the EVO Living App with help from a member of the EVO team"
              width={1400}
              height={787}
              sizes="(min-width: 880px) 46vw, 100vw"
            />
          </div>
          <div className="mt-3">
            <Quote t={testimonials.rebeccaJoseph} large card />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="guides-title">
        <div className="container">
          <h2 id="guides-title">Guides and FAQs</h2>
          <ul className="covers">
            {GUIDES.map(([href, label, img]) => (
              <li key={href}>
                <Link href={href}>
                  {img ? (
                    <Image src={img} alt="" width={900} height={636} sizes="(min-width: 760px) 33vw, 100vw" />
                  ) : (
                    <span className="covers__faq" aria-hidden="true">
                      Resident FAQs
                    </span>
                  )}
                  <strong>{label}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--warm" id="damp-and-mould" aria-labelledby="damp-title">
        <div className="container">
          <h2 id="damp-title">Damp and mould at home</h2>
          <div className="split-art split-art--top">
            <div>
              <h3>If you can see damp or mould</h3>
              <p>
                Report it straight away in the EVO Living App. Choose the category, describe what you can see and add a
                photo. You will get a reference number.
              </p>
              <p>
                If you cannot use the app, call us on <a href={tel(contact.residentPhone)}>{contact.residentPhone}</a>.
              </p>
              <p className="mb-0">
                If you rent from a Council or housing association, they have fixed timescales to look into it once you
                have told them.
              </p>
            </div>
            <div>
              <h3>Ways to help prevent it</h3>
              <ul className="tick-list tick-list--compact mb-0">
                {DAMP_TIPS.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
