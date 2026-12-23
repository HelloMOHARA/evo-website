import Image from 'next/image';
import Illustration from './Illustration';
import Laptop from './Laptop';

// The journey of a repair, step by step, on How it works. Steps and wording from Steve,
// 23 December 2026. Residents choose their appointments: never say EVO gives them one.
const Phone = ({ src, alt, w, h, framed }) => (
  <Image className={framed ? 'steps__framed' : 'steps__screen'} src={src} alt={alt} width={w} height={h} sizes="140px" />
);
const Shot = ({ src, alt }) => (
  <Image className="steps__photo" src={src} alt={alt} width={900} height={675} sizes="(min-width: 960px) 280px, 90vw" />
);

const STEPS = [
  {
    title: 'Download the app',
    body: 'The resident downloads the EVO Living App.',
    pic: <Illustration name="evo-app-services" size={210} />,
  },
  {
    title: 'Report the repair',
    body: 'The resident reports the repair and chooses the appointments that suit them.',
    pic: <Phone src="/images/app/living-app-report-a-problem.webp" alt="The Report a problem screen in the EVO Living App" w={420} h={884} />,
  },
  {
    title: 'Match the trade',
    body: 'The job goes out to our trades network and is accepted by a suitably qualified tradesperson.',
    pic: <Phone src="/images/app/trades-app-home-framed.webp" alt="New jobs in the EVO Trades App" w={652} h={1271} framed />,
  },
  {
    title: 'Confirm the visit',
    body: 'The resident is told who is doing the work, and which of their chosen appointments has been matched.',
    pic: <Illustration name="evo-tracking" size={230} />,
  },
  {
    title: 'Carry out the work',
    body: 'The tradesperson updates the job with photos, videos and the parts and materials used.',
    pic: <Illustration name="evo-what-we-do" size={200} />,
  },
  {
    title: 'Check the quality',
    body: 'EVO checks the completed job and signs it off.',
    pic: <Shot src="/images/photos/evo-operations-team.webp" alt="The EVO operations team at work in the office" />,
  },
  {
    title: 'Ask the resident',
    body: 'Our customer satisfaction team asks the resident how the job was handled.',
    pic: (
      <span className="steps__stars" aria-hidden="true">
        ★★★★★
      </span>
    ),
  },
];

export default function RepairJourney() {
  return (
    <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <div className="steps__pic">{s.pic}</div>
            <span className="steps__num" aria-hidden="true">
              {i + 1}
            </span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
        <li className="steps__landlord">
          <div className="steps__pic">
            <Laptop sizes="260px" />
          </div>
          <h3>You see it all, in real time</h3>
          <p>
            Throughout the job, the EVO MARS platform shows you every update, how the work is progressing, and any
            actions or approvals needed from you.
          </p>
        </li>
    </ol>
  );
}
