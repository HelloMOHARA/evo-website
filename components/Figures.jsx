import { headlineFigures, SHOW_TBC } from '@/data/site';
import Tbc from './Tbc';

// The orange figures strip. The homepage uses it twice, for the headline figures and for
// the compliance figures. The compliance ones are navy, as the orange closing block follows them.
export default function Figures({ items = headlineFigures, label = 'EVO in numbers', navy = false }) {
  const shown = items.filter((f) => SHOW_TBC || !f.hold);
  if (!shown.length) return null;
  return (
    <section className={`figures figures--plain ${navy ? 'figures--navy' : ''}`} aria-label={label}>
      <div className="container">
        <ul className="figures__list" style={{ '--figures-cols': shown.length }}>
          {shown.map((f) => (
            <li key={f.label}>
              <span className="figures__value">{f.value}</span>
              <span className="figures__label">{f.label}</span>
              {f.tbc && <Tbc>{f.tbc}</Tbc>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
