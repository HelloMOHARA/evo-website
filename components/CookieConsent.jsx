'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { googleAnalyticsId } from '@/data/site';

// Google Analytics sets cookies, so UK rules say it may only load after someone agrees.
//   CookieConsent    the banner, on every page until a choice is made (see app/layout.jsx)
//   CookieSettings   change your mind, on the privacy policy page
// Nothing is loaded from Google before "Accept", and only the live site ever loads it.
// On a preview the banner shows so it can be reviewed, but no visits are sent.
const KEY = 'evo-cookies';
const CHANGED = 'evo-cookies-changed';
const ASK_AGAIN_AFTER = 1000 * 60 * 60 * 24 * 182; // about six months

function readChoice() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && Date.now() - saved.at < ASK_AGAIN_AFTER ? saved.choice : null;
  } catch {
    return null;
  }
}

function saveChoice(choice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    // Storage is blocked, so the choice lasts for this page only.
  }
  window.dispatchEvent(new CustomEvent(CHANGED, { detail: choice }));
}

function startGoogle() {
  window[`ga-disable-${googleAnalyticsId}`] = false;
  if (document.getElementById('google-analytics')) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // Google needs the arguments object itself, not an array.
    window.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', googleAnalyticsId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const s = document.createElement('script');
  s.id = 'google-analytics';
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`;
  document.head.appendChild(s);
}

function stopGoogle() {
  window[`ga-disable-${googleAnalyticsId}`] = true;
  const host = window.location.hostname.replace(/^www\./, '');
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (!/^_ga(_|$)/.test(name)) return;
    ['', `; domain=${host}`, `; domain=.${host}`].forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d}`;
    });
  });
}

export default function CookieConsent({ live = false }) {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (live && !googleAnalyticsId) return; // nothing to ask about
    const apply = (choice) => {
      setAsking(!choice);
      if (!live) return;
      if (choice === 'accepted') startGoogle();
      if (choice === 'rejected') stopGoogle();
    };
    apply(readChoice());
    const onChange = (e) => apply(e.detail);
    window.addEventListener(CHANGED, onChange);
    return () => window.removeEventListener(CHANGED, onChange);
  }, [live]);

  // Leaves room at the bottom of the page so the banner never hides a focused link.
  useEffect(() => {
    document.documentElement.classList.toggle('is-asking-cookies', asking);
  }, [asking]);

  if (!asking) return null;
  return (
    <section className="cookie-banner" aria-labelledby="cookie-title">
      <div className="container cookie-banner__inner">
        <div>
          <h2 id="cookie-title">Can we use Google Analytics cookies?</h2>
          <p>
            They help us see how people use the site so we can improve it. You can change your mind at any time in our{' '}
            <Link href="/privacy-policy#cookies">cookie settings</Link>.
          </p>
        </div>
        <div className="cookie-banner__buttons">
          <button type="button" className="btn btn-primary" onClick={() => saveChoice('accepted')}>
            Accept
          </button>
          <button type="button" className="btn btn-primary" onClick={() => saveChoice('rejected')}>
            Reject
          </button>
        </div>
      </div>
    </section>
  );
}

export function CookieSettings() {
  const [choice, setChoice] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setChoice(readChoice());
    const onChange = (e) => setChoice(e.detail);
    window.addEventListener(CHANGED, onChange);
    return () => window.removeEventListener(CHANGED, onChange);
  }, []);

  const accepted = choice === 'accepted';
  function change() {
    saveChoice(accepted ? 'rejected' : 'accepted');
    setMessage(accepted ? 'Google Analytics is now off.' : 'Google Analytics is now on.');
  }

  return (
    <div className="stats-choice">
      <p>
        Google Analytics cookies are <strong>{accepted ? 'on' : 'off'}</strong> in this browser.
      </p>
      <button type="button" className="btn btn-secondary" onClick={change}>
        {accepted ? 'Turn off Google Analytics' : 'Allow Google Analytics'}
      </button>
      <p className="mb-0" role="status">
        {message}
      </p>
    </div>
  );
}
