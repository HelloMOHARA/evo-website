'use client';

import { useImperativeHandle, useRef, useState } from 'react';

// The pop-up both homepage videos play in. The video only exists while the pop-up is open, so
// nothing downloads beforehand and closing it always stops the sound.
// The parent opens it with ref.current.open().
export default function VideoDialog({ ref, title, portrait = false, children }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  useImperativeHandle(ref, () => ({
    open() {
      setOpen(true);
      dialog.current.showModal();
    },
  }));
  const close = () => dialog.current.close();
  // The browser closes it on Escape. A click on the dark area lands on the dialog itself.
  return (
    <dialog
      ref={dialog}
      className={`video-dialog ${portrait ? 'video-dialog--portrait' : ''}`}
      aria-label={title}
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <button type="button" className="video-dialog__close" aria-label="Close video" onClick={close}>
        <span aria-hidden="true">&times;</span>
      </button>
      {open && <div className="video-frame">{children}</div>}
    </dialog>
  );
}
