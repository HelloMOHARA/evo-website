'use client';

import { useState } from 'react';
import { logoOpacity } from '@/data/logos';

// Client logos on a slow loop. It can be paused with the button, stops on hover and
// keyboard focus, and becomes a plain sideways-scrolling row for reduced motion.
export default function LogoCarousel({ logos, label }) {
  const [paused, setPaused] = useState(false);
  const row = (copy) => (
    <ul className="logo-carousel__row" aria-hidden={copy || undefined} aria-label={copy ? undefined : label}>
      {logos.map((l) => (
        <li key={l.name}>
          <img
            src={l.src}
            alt={copy ? '' : l.name}
            width={l.width}
            height={l.height}
            decoding="async"
            style={{ opacity: logoOpacity[l.name] }}
          />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`logo-carousel ${paused ? 'is-paused' : ''}`}>
      <div className="logo-carousel__window">
        <div className="logo-carousel__track">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <button type="button" className="logo-carousel__toggle" onClick={() => setPaused((p) => !p)}>
        {paused ? 'Play logos' : 'Pause logos'}
      </button>
    </div>
  );
}
