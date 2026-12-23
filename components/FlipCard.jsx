'use client';

import { useState } from 'react';

// A board member's photograph that turns over to show their biography. One button covers the
// whole card, so it works with a mouse, a finger or a keyboard.
export default function FlipCard({ name, role, photo, bio }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`flip ${open ? 'is-open' : ''}`}>
      <div className="flip__inner">
        <div className="flip__face flip__front" aria-hidden={open}>
          <img src={photo} alt="" loading="lazy" decoding="async" />
          <div className="flip__label">
            <h4>{name}</h4>
            <p>{role}</p>
          </div>
        </div>
        <div className="flip__face flip__back" aria-hidden={!open}>
          <h4>{name}</h4>
          <p>{bio}</p>
        </div>
      </div>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>
          {open ? 'Back to photo' : 'Biography'}
          <span className="visually-hidden">, {name}</span>
        </span>
      </button>
    </div>
  );
}
