import { board, departments, initials } from '@/data/team';
import FlipCard from './FlipCard';
import Tbc from './Tbc';

// The board, whose cards turn over to a biography, then everyone else by department with a
// photograph, name and job title. A person without a photograph shows their initials until one is
// added to data/team.js.
function Person({ p }) {
  return (
    <li className="ev3-person">
      <div className="ev3-person-photo">
        {p.photo ? (
          <img src={p.photo} alt="" loading="lazy" decoding="async" />
        ) : (
          <span aria-hidden="true">{initials(p.name)}</span>
        )}
      </div>
      <div className="ev3-person-text">
        <h4>{p.name}</h4>
        <p className="ev3-person-role">{p.role}</p>
        {p.tbc && <Tbc>{p.tbc}</Tbc>}
      </div>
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
