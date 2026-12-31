import { SHOW_TBC } from '@/data/site';
import { board, departments, initials } from '@/data/team';
import FlipCard from './FlipCard';
import Tbc from './Tbc';

// The board, then everyone else by department. A person without a photograph shows their
// initials until one is added to data/team.js. Everyone's card turns over to a biography: add it
// as `bio` in data/team.js. Until then the back shows a yellow tag, and on the live site, where
// the tags are off, that person has no Biography link.
function Person({ p }) {
  const picture = (
    <div className="ev3-person-photo">
      {p.photo ? (
        <img src={p.photo} alt="" loading="lazy" decoding="async" />
      ) : (
        <span aria-hidden="true">{initials(p.name)}</span>
      )}
    </div>
  );
  const note = p.tbc && <Tbc>{p.tbc}</Tbc>;
  if (!p.bio && !SHOW_TBC) {
    return (
      <li className="ev3-person">
        {picture}
        <div className="ev3-person-text">
          <h4>{p.name}</h4>
          <p className="ev3-person-role">{p.role}</p>
        </div>
      </li>
    );
  }
  return (
    <li>
      <FlipCard name={p.name} role={p.role} bio={p.bio || <Tbc>biography to come</Tbc>} front={{ picture, note }} />
    </li>
  );
}

export default function Team() {
  return (
    <>
      <h3>Board</h3>
      <ul className="board">
        {board.map((p) => (
          <li key={p.name}>
            <FlipCard name={p.name} role={p.role} photo={p.photo} bio={p.bio} />
          </li>
        ))}
      </ul>
      {departments.map((d) => (
        <div key={d.name} className="staff-group">
          <h3>{d.name}</h3>
          <ul className="staff">
            {d.people.map((p) => (
              <Person key={p.name} p={p} />
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
