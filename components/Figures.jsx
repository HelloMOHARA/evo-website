import { headlineFigures } from '@/data/site';
import Tbc from './Tbc';

// The orange figures strip. The homepage uses it twice, for the headline figures and for
// the compliance figures, so the two always look the same.
export default function Figures({ items = headlineFigures, label = 'EVO in numbers' }) {
  return (
    <section className="figures figures--plain" aria-label={label}>
      <div className="container">
        <ul className="figures__list" style={{ '--figures-cols': items.length }}>
          {items.map((f) => (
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
