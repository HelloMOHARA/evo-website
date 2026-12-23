'use client';

import { useEffect, useState } from 'react';

// Vercel Web Analytics: counts visits without cookies. UK rules let a site do this without a
// consent banner if visitors are told and can opt out simply, so the two parts belong together:
//   VisitorStats   loads the counter on the live site only (see app/layout.jsx)
//   StatsChoice    the opt-out button on the privacy policy page
// Web Analytics also has to be switched on in the Vercel project.
const KEY = 'evo-no-stats';

function optedOut() {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export default function VisitorStats() {
  useEffect(() => {
    if (optedOut() || document.getElementById('visitor-stats')) return;
    window.va = window.va || ((...args) => (window.vaq = window.vaq || []).push(args));
    // Drops anything after the ? in an address, and stops at once if someone opts out.
    window.va('beforeSend', (event) => (optedOut() ? null : { ...event, url: event.url.split('?')[0] }));
    const s = document.createElement('script');
    s.id = 'visitor-stats';
    s.defer = true;
    s.src = '/_vercel/insights/script.js';
    document.head.appendChild(s);
  }, []);
  return null;
}

export function StatsChoice() {
  const [out, setOut] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => setOut(optedOut()), []);

  function change() {
    try {
      if (out) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, '1');
      setOut(!out);
      setMessage(out ? 'Your visits can be counted again.' : 'Your visits will not be counted in this browser.');
    } catch {
      setMessage('Your browser is blocking this setting, so your choice could not be saved.');
    }
  }

  return (
    <div className="stats-choice">
      <p>
        {out
          ? 'Your visits are not being counted in this browser.'
          : 'You can opt out of visit counts at any time. We save your choice in this browser so that we can respect it.'}
      </p>
      <button type="button" className="btn btn-secondary" onClick={change}>
        {out ? 'Count my visits again' : 'Do not count my visits'}
      </button>
      <p className="mb-0" role="status">
        {message}
      </p>
    </div>
  );
}
