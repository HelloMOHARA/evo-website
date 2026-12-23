import CaseStudyCards from '@/components/CaseStudyCards';
import ClosingCta from '@/components/ClosingCta';
import Icon, { IconBadge } from '@/components/Icon';
import Illustration from '@/components/Illustration';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import SectionHead from '@/components/SectionHead';
import Tbc from '@/components/Tbc';

export const metadata = {
  title: 'Repairs for Housing Associations and Councils | EVO',
  description:
    "Fixed-price repairs for housing associations and Councils, with the evidence for consumer standards, TSMs and Awaab's Law recorded as the work happens.",
  alternates: { canonical: '/who-we-help/housing' },
};

const AREAS = [
  ['shieldCheck', 'Consumer standards', 'The Safety and Quality Standard covers repairs and the condition of homes.'],
  [
    'chart',
    'Tenant Satisfaction Measures',
    'Satisfaction with repairs, and the time they take, are required to be submitted to the regulator.',
  ],
  ['clock', 'Awaab’s Law', 'Phase 1 and phase 2 set fixed timescales for emergency and significant hazards.'],
  [
    'scales',
    'Housing Ombudsman',
    'The Ombudsman requires evidence of what happened and when, and of the repairs carried out.',
  ],
];

const APPROACH = [
  ['Several contractors, each with their own paperwork', 'One provider and one record for every repair'],
  ['Evidence gathered from emails and calls after a complaint', 'Photographs, times and notes recorded during the job'],
  ['Appointments set for the resident', 'Appointments the resident chooses, with live tracking'],
  ['Performance reported at the end of the quarter', 'KPI dashboards you can open at any time'],
];

const VALUE = [
  ['chat', 'Fewer complaints', 'Residents can see what is happening with their repair.'],
  ['phone', 'One helpdesk', 'Once all homes transfer to EVO, you no longer need your own repairs call centre.'],
  ['dashboard', 'One system', 'Repairs, compliance and reporting are managed in the same place.'],
  ['hardHat', 'Contractors managed', 'EVO handles vetting, insurance checks and day-to-day management.'],
  ['warranty', 'One party for warranty work', 'EVO arranges any return visit within the 12-month warranty.'],
  ['calendar', 'Better access', 'Good repairs build trust, which helps with gas, electrical and fire door visits.'],
];

const AWAAB = [
  ['Report', 'Each report is categorised as an emergency or significant hazard and given the right priority.'],
  ['Respond', 'EVO books the investigation and the work to the timescale that applies.'],
  ['Record', 'Dates, photographs and findings are stored against the property as the work happens.'],
  ['Review', 'KPIs show performance against each timescale, ready for audits and board reports.'],
];

export default function HousingPage() {
  return (
    <>
      <PageHero
        eyebrow="Housing Associations &amp; Councils"
        title="Repairs and compliance, managed for you"
        lead="Managing repairs, keeping homes compliant and showing the evidence takes a great deal of time. EVO takes on that work, meets the deadlines and gives you the records for audits and board reports."
        crumbs={[{ label: 'Who we help' }, { label: 'Housing Associations & Councils' }]}
        art="evo-what-we-do"
      />

      <section className="ev2-band" aria-labelledby="areas-title">
        <div className="container">
          <h2 id="areas-title">Why repairs matter from a regulatory standpoint</h2>
          <p>Repairs play a part in four areas that housing organisations are assessed on.</p>
          <div className="ev2-band-grid">
            {AREAS.map(([icon, t, d]) => (
              <div className="ev2-band-item" key={t}>
                <IconBadge name={icon} />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="A new approach" lead="One provider and one system, from the first report to the completed repair." />
          <div className="ev2-pairs">
            <div className="ev2-pair ev2-pair-head">
              <div>The traditional approach</div>
              <div>With EVO</div>
            </div>
            {APPROACH.map(([a, b]) => (
              <div className="ev2-pair" key={a}>
                <div className="ev2-a">{a}</div>
                <div className="ev2-b">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--grey">
        <div className="container">
          <SectionHead
            title="Value for money"
            lead="Fewer failed visits mean lower costs, fewer repeat calls and better relationships with residents."
          />
          <div className="visits" role="img" aria-label="Failed visits: around 4% with EVO, against an industry range of 20% to 75%.">
            <div>
              <span>EVO</span>
              <span className="visits__track">
                <i style={{ width: '4%' }} />
              </span>
              <b>Around 4%</b>
            </div>
            <div>
              <span>Industry range</span>
              <span className="visits__track">
                <i className="visits__range" style={{ left: '20%', width: '55%' }} />
              </span>
              <b>20% to 75%</b>
            </div>
          </div>
          <p>
            Failed visits as a share of all visits <Tbc>confirm both figures and the source</Tbc>
          </p>
          <ul className="wwh-worth mt-3">
            {VALUE.map(([icon, t, d]) => (
              <li key={t}>
                <Icon name={icon} size={20} />
                <div>
                  <strong>{t}</strong>
                  <span>{d}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Awaab&rsquo;s Law compliance" />
          <p>
            EVO helps your organisation meet the phase 1 and phase 2 requirements, and holds the evidence that shows it.
          </p>
          <ol className="timeline timeline--4">
            {AWAAB.map(([t, d]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--grey">
        <div className="container">
          <SectionHead
            title="Works with your housing management system"
            lead="EVO can integrate with any housing management system. Your organisation keeps all its information in its own systems, linked to the data you already hold about the property and the resident."
          />
          <div className="flow">
            <div className="flow__from">
              <strong>EVO dashboard (MARS)</strong>
              <span>Repairs, certificates and resident updates</span>
            </div>
            <span className="flow__arrow" aria-hidden="true" />
            <ul className="flow__to" aria-label="Housing management systems">
              <li>MRI</li>
              <li>Rubixx</li>
              <li>Civica Cx</li>
              <li>Your own system</li>
            </ul>
          </div>
          <p className="mt-2 mb-0">
            <Tbc>confirm system names and supply logos</Tbc>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Case studies" />
          <CaseStudyCards />
        </div>
      </section>

      <section className="section section--grey">
        <div className="container">
          <div className="ev3-split ev3-split--narrow">
            <Photo
              src="/images/photos/evo-resident-engagement-session.webp"
              alt="EVO running a resident engagement session on an estate"
              width={900}
              height={1200}
              sizes="(min-width: 880px) 40vw, 100vw"
            />
            <div>
              <h2>Social value, the EVO way</h2>
              <p>
                Local tradespeople carry out repairs for their local community, and residents with a trade can join the
                network themselves.
              </p>
              <p className="mb-0">
                Sole traders and micro businesses often miss out on this work because of the quoting and
                pre-qualification involved. EVO makes it easier for them to join, and supports them with regular work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-art">
          <div>
            <h2>What makes EVO different</h2>
            <p>
              EVO provides the system and carries out the work. We report on it with KPIs and hold the evidence, so you
              can answer questions later.
            </p>
            <p className="mb-0">
              The service is digitally driven, and residents can still contact us by email, phone, WhatsApp or SMS.
            </p>
          </div>
          <Illustration name="evo-app-services" size={380} />
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
