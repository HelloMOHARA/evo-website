'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Rows that scroll sideways on a phone have to be reachable with a keyboard. This makes a
// row focusable only while it really scrolls, so desktop visitors get no extra tab stops.
const ROWS = '.swipe-mobile, .table-wrap';

export default function ScrollFocus() {
  const pathname = usePathname();
  useEffect(() => {
    const update = () => {
      document.querySelectorAll(ROWS).forEach((el) => {
        const scrolls = el.scrollWidth > el.clientWidth + 1;
        const hasStop = el.querySelector('a[href], button, input, select, textarea');
        if (scrolls && !hasStop) {
          el.tabIndex = 0;
          if (el.tagName === 'DIV' && !el.hasAttribute('aria-label')) {
            el.setAttribute('role', 'group');
            el.setAttribute('aria-label', 'Scrolls sideways');
          }
        } else {
          el.removeAttribute('tabindex');
        }
      });
    };
    update();
    window.addEventListener('resize', update);
    document.addEventListener('load', update, true); // pictures arriving late can widen a row
    return () => {
      window.removeEventListener('resize', update);
      document.removeEventListener('load', update, true);
    };
  }, [pathname]);
  return null;
}
