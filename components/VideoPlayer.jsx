'use client';

import { useRef } from 'react';
import VideoDialog from './VideoDialog';

// A poster with a play button over it. Pressing it plays the video in a pop-up over the page,
// the same as the explainer video (Jane, 31 December 2026).
//
// The poster is needed because a bare <video> shows a still with no reliable play button: it
// differs by browser, and Safari on iOS draws none until you tap. Nothing downloads until
// someone presses play. The file is 10MB, and most visitors will never watch it.
export default function VideoPlayer({ posterAlt = '', src, poster, width, height, label = 'Play the video' }) {
  const dialog = useRef(null);
  const title = label.replace(/^Play the /, 'The ');
  return (
    <>
      <div className="ev3-player">
        <button type="button" className="ev3-player-poster" aria-haspopup="dialog" onClick={() => dialog.current.open()}>
          <img src={poster} alt={posterAlt} width={width} height={height} loading="lazy" decoding="async" />
          <span className="ev3-player-btn" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
            </svg>
          </span>
          <span className="visually-hidden">{label}</span>
        </button>
      </div>
      <VideoDialog ref={dialog} title={title} portrait={height > width}>
        <video aria-label={title} controls autoPlay playsInline poster={poster} width={width} height={height}>
          <source src={src} type="video/mp4" />
          Your browser cannot play this video.
        </video>
      </VideoDialog>
    </>
  );
}
