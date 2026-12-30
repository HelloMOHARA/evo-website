'use client';

import { useRef, useState } from 'react';
import { PlayIcon } from './Icons';

// Click-to-load Vimeo player (brief HOME-03): nothing loads from Vimeo until the
// visitor presses play, which protects page speed. No autoplay on page load.
// It opens in a pop-up over the page, as on the original evo-pm.com, with Vimeo's own title,
// full screen button and link to Vimeo (Steve, 30 December 2026).
// Captions are switched on with texttrack=en (upload captions or an SRT in Vimeo).
export default function VimeoFacade({ vimeoId, title, poster, rounded = false, posterHasPlay = false }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const play = () => {
    setOpen(true);
    dialog.current.showModal();
  };
  const close = () => dialog.current.close();
  return (
    <>
      <button
        type="button"
        className={`video-facade ${rounded ? 'video-facade--rounded' : ''}`}
        aria-haspopup="dialog"
        onClick={play}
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
      {/* The browser closes it on Escape. A click on the dark area lands on the dialog itself. */}
      <dialog
        ref={dialog}
        className="video-dialog"
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <button type="button" className="video-dialog__close" aria-label="Close video" onClick={close}>
          <span aria-hidden="true">&times;</span>
        </button>
        {open && (
          <div className="video-frame">
            <iframe
              src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&texttrack=en&dnt=1`}
              title={title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </dialog>
    </>
  );
}
