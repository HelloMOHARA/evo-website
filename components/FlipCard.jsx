'use client';

import { useEffect, useRef, useState } from 'react';

// A board member's photograph that turns over to show their biography. One button covers the
// whole card, so it works with a mouse, a finger or a keyboard. With a mouse, pointing at the
// name also turns the card, and moving off the card turns it back (Jane, 31 December 2026).
//
// Staff cards pass their own front as `front`. They are smaller, so an open one grows to fit
// however long its biography is.
export default function FlipCard({ name, role, photo, bio, front }) {
  const [open, setOpen] = useState(false);
  const nameRef = useRef(null);
  const cardRef = useRef(null);
  const backRef = useRef(null);
  const hoveredAt = useRef(0); // when hovering opened the card; 0 if a click or key did
  const waitForLeave = useRef(false); // just closed by hand: stay closed until the mouse leaves

  function turn(next) {
    if (next && front) {
      // The biography's full height, and how much taller that is than the closed card.
      const closed = cardRef.current.offsetHeight;
      const full = Math.max(closed, backRef.current.scrollHeight);
      cardRef.current.style.setProperty('--open-height', `${full}px`);
      cardRef.current.style.setProperty('--grow', `${full - closed}px`);
    }
    setOpen(next);
  }

  function onPointerMove(e) {
    if (e.pointerType !== 'mouse' || open || waitForLeave.current) return;
    const r = nameRef.current.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
    hoveredAt.current = Date.now();
    turn(true);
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
    turn(!open);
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
      ref={cardRef}
      className={`flip ${front ? 'flip--staff' : ''} ${open ? 'is-open' : ''}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="flip__inner">
        <div className="flip__face flip__front" aria-hidden={open}>
          {front ? front.picture : <img src={photo} alt="" loading="lazy" decoding="async" />}
          <div className="flip__label">
            <h4 ref={nameRef}>{name}</h4>
            <p>{role}</p>
            {front?.note}
          </div>
        </div>
        <div ref={backRef} className="flip__face flip__back" aria-hidden={!open}>
          <h4>{name}</h4>
          {typeof bio === 'string' ? <p>{bio}</p> : bio}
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
