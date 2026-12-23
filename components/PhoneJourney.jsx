import Image from 'next/image';

// Steps shown with a tilted phone screen. `tap` puts a ring on the part of the screen being
// pressed, as percentages from the left and top. A step can pass `art` in place of a screen.
export default function PhoneJourney({ steps }) {
  return (
    <ol className="journey" style={{ '--steps': steps.length }}>
      {steps.map((s, i) => (
        <li key={s.title}>
          <div className="journey__pic">
            {s.art || (
              <div className={`journey__phone ${s.frame ? 'journey__phone--frame' : ''}`}>
                <Image src={s.img} alt={s.alt} width={s.w} height={s.h} sizes="190px" />
                {s.tap && (
                  <span className="journey__tap" style={{ left: `${s.tap[0]}%`, top: `${s.tap[1]}%` }} aria-hidden="true" />
                )}
              </div>
            )}
          </div>
          <h3>
            <span className="journey__num">{i + 1}</span> {s.title}
          </h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
