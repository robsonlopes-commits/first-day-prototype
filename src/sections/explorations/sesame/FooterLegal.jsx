import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// The short Sesame Workshop notice ("TM and © 2026 Sesame Workshop.", owner 2026-12-07, from the license guidelines) goes in the legal line of the REAL footer, at the end of its
// copyright row ("© 2026, First Day Life Inc. All rights reserved. | Terms ... | Do Not Sell My Information | TM and © 2026 Sesame Workshop."), in the same style as its other pieces.
// The footer component itself is not touched (it is shared with every other page): this adds a small piece into that row while a Sesame page is on screen and takes it away when the page leaves.
export default function FooterLegal() {
  const [host, setHost] = useState(null);
  useLayoutEffect(() => {
    let el = null; let pad = null; let t = 0; let tries = 0;
    const attach = () => {
      const row = document.querySelector('.footer__copyright > small.copyright__content');
      if (row) {
        el = document.createElement('small'); el.className = 'copyright__content ss-footer-legal'; row.appendChild(el);
        // the Elmo mascot is fixed at the bottom left of the screen and would sit over the last line of the page: leave it room below the legal line
        pad = row.parentElement; if (pad) pad.style.paddingBottom = '112px';
        setHost(el); return;
      }
      if (tries++ < 20) t = window.setTimeout(attach, 150); // the footer can render a moment after the page
    };
    attach();
    return () => { window.clearTimeout(t); if (el && el.parentNode) el.parentNode.removeChild(el); if (pad) pad.style.paddingBottom = ''; };
  }, []);
  return host ? createPortal(' | TM and © 2026 Sesame Workshop.', host) : null;
}
