import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './StickerStudio.css';
import StickerStage from './StickerStage.jsx';
import StickerCheckbox from './StickerCheckbox.jsx';
import { useCart } from '../layout/CartContext.jsx';
import { sheetOn, addSheetLine, hasSheet } from './stickerSheetStore.js';

// VERSION B (/explorations/stickers): only the checkbox row, with a small "See How It Looks" link. The link opens a bottom sheet with a few short lines, the sticker playground
// and a big fixed button that adds the sticker sheet to the order for $1 (one sheet per order). The sheet slides up, closes with the X, the backdrop, Esc or a swipe down on the handle.
const EXIT_MS = 300;

function BottomSheet({ onClose, shown }) {
  const cart = useCart();
  const panel = useRef(null);
  const closeBtn = useRef(null);
  const grab = useRef(null);
  const inCart = hasSheet(cart);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  useEffect(() => { if (shown) closeBtn.current?.focus({ preventScroll: true }); }, [shown]);

  // swipe down on the handle to close
  const down = (e) => { grab.current = { y: e.clientY, dy: 0 }; e.currentTarget.setPointerCapture(e.pointerId); panel.current.style.transition = 'none'; };
  const move = (e) => { const g = grab.current; if (!g) return; g.dy = Math.max(0, e.clientY - g.y); panel.current.style.transform = `translateY(${g.dy}px)`; };
  const up = () => {
    const g = grab.current; grab.current = null;
    if (!g) return;
    panel.current.style.transition = '';
    panel.current.style.transform = '';
    if (g.dy > 90) onClose();
  };

  const add = () => {
    if (!inCart) addSheetLine(cart);
    sheetOn.set(true); // the checkbox behind shows it is in
    window.setTimeout(onClose, 380);
  };

  return createPortal(
    <div className={`st-sheet${shown ? ' is-shown' : ''}`} role="dialog" aria-modal="true" aria-label="The sticker sheet">
      <div className="st-sheet__backdrop" onClick={onClose} />
      <div className="st-sheet__panel" ref={panel}>
        <div className="st-sheet__grab" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}><i className="st-sheet__handle" /></div>
        <button type="button" className="st-sheet__x" ref={closeBtn} aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <div className="st-sheet__body">
          <h2 className="st-sheet__title">Decorate Your Bottle</h2>
          <StickerStage />
          <p className="st-sheet__lead"><strong>Six real stickers for $1</strong><span>One sheet ships with your order.</span><span>Stick them on anything.</span></p>
        </div>
        <div className="st-sheet__foot">
          <button type="button" className="st-sheet__cta fd-btn fd-btn--large fd-btn--primary fd-btn-shape--pill" onClick={add} disabled={inCart}>
            <strong>{inCart ? 'Added To Order' : 'Add To Order For $1'}</strong>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function StickerOfferB() {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const opener = useRef(null);
  const open = useCallback((el) => {
    opener.current = el;
    setMounted(true);
    window.setTimeout(() => setShown(true), 30); // after the first paint at the hidden position, so the slide up animates
  }, []);
  const close = useCallback(() => {
    setShown(false);
    window.setTimeout(() => { setMounted(false); opener.current?.focus?.({ preventScroll: true }); }, EXIT_MS);
  }, []);
  useEffect(() => { // the page behind does not scroll while the sheet is open
    if (!mounted) return undefined;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = prev; };
  }, [mounted]);
  return (
    <div className="st-studio st-studio--b" data-component="sticker-offer-b">
      <StickerCheckbox onLink={open} />
      {mounted && <BottomSheet onClose={close} shown={shown} />}
    </div>
  );
}
