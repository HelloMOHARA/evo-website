'use client';

import { useRef } from 'react';
import { PlayIcon } from './Icons';
import VideoDialog from './VideoDialog';

// Click-to-load Vimeo player (brief HOME-03): nothing loads from Vimeo until the
// visitor presses play, which protects page speed. No autoplay on page load.
// It opens in a pop-up over the page, as on the original evo-pm.com, with Vimeo's own title,
// full screen button and link to Vimeo (Steve, 30 December 2026).
// Captions are switched on with texttrack=en (upload captions or an SRT in Vimeo).
export default function VimeoFacade({ vimeoId, title, poster, rounded = false, posterHasPlay = false }) {
  const dialog = useRef(null);
  return (
    <>
      <button
        type="button"
        className={`video-facade ${rounded ? 'video-facade--rounded' : ''}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current.open()}
      >
        {poster ? (
          <img src={poster} alt="" loading="lazy" decoding="async" />
        ) : (
          <img
            src="/images/brand/evo-logomark.svg"
            alt=""
            style={{ width: 70, height: 'auto', margin: '0 auto', position: 'absolute', top: 24, left: 24, opacity: 0.9 }}
          />
        )}
        {!posterHasPlay && (
          <span className="video-facade__play">
            <PlayIcon />
          </span>
        )}
        <span className={posterHasPlay ? 'visually-hidden' : 'video-facade__label'}>Play video: {title}</span>
      </button>
      <VideoDialog ref={dialog} title={title}>
        <iframe
          src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&texttrack=en&dnt=1`}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </VideoDialog>
    </>
  );
}
