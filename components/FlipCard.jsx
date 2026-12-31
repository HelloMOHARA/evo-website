'use client';

import { useEffect, useRef, useState } from 'react';

// A board member's photograph that turns over to show their biography. One button covers the
// whole card, so it works with a mouse, a finger or a keyboard. With a mouse, pointing at the
// name also turns the card, and moving off the card turns it back (Jane, 31 December 2026).
export default function FlipCard({ name, role, photo, bio }) {
  const [open, setOpen] = useState(false);
  const nameRef = useRef(null);
  const hoveredAt = useRef(0); // when hovering opened the card; 0 if a click or key did
  const waitForLeave = useRef(false); // just closed by hand: stay closed until the mouse leaves

  function onPointerMove(e) {
    if (e.pointerType !== 'mouse' || open || waitForLeave.current) return;
    const r = nameRef.current.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
    hoveredAt.current = Date.now();
    setOpen(true);
  }

  function onPointerLeave() {
    waitForLeave.current = false;
    if (hoveredAt.current) setOpen(false);
    hoveredAt.current = 0;
  }

  function onClick() {
    // A click on the name lands just after hovering has turned the card. Keep it open.
    const justTurned = open && Date.now() - hoveredAt.current < 700;
    hoveredAt.current = 0;
    if (justTurned) return;
    waitForLeave.current = open;
    setOpen(!open);
  }

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      waitForLeave.current = hoveredAt.current > 0;
      hoveredAt.current = 0;
      setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div
      className={`flip ${open ? 'is-open' : ''}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="flip__inner">
        <div className="flip__face flip__front" aria-hidden={open}>
          <img src={photo} alt="" loading="lazy" decoding="async" />
          <div className="flip__label">
            <h4 ref={nameRef}>{name}</h4>
            <p>{role}</p>
          </div>
        </div>
        <div className="flip__face flip__back" aria-hidden={!open}>
          <h4>{name}</h4>
          <p>{bio}</p>
        </div>
      </div>
      <button type="button" aria-expanded={open} onClick={onClick}>
        <span>
          {open ? 'Back to photo' : 'Biography'}
          <span className="visually-hidden">, {name}</span>
        </span>
      </button>
    </div>
  );
}
