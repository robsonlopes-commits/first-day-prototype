import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import AltProductCard from '../../AltProductCard.jsx';
import { getProduct, DEFAULT_DISCOUNT } from '../../../data/products.js';
import { LOGO } from './ss.jsx';
import { customImg } from '../../../lib/assets.js';
import '../../../styles/ui-kit.css';
import '../../../styles/theme/fd-button.css';
import '../../../styles/theme/pbfcm-product-carousel-alt.css';
import './limitedModal.css';

// EXPLORATION Sesame Street (the Home): the modal of the Limited Edition banner. It lists the three products that have the Sesame Street edition (the Toddlers' Multi, the Toddlers'
// Probiotic and the Toddlers' Starter Pack with both) so the shopper can pick one, with the card of the Home carousel (AltProductCard: price, rating, See Ingredients, Add To Cart).
// The title, the picture and the link of each card go to the SESAME edition of its page (?sesame=1 opens it directly). Desktop: a dialog with three cards. Phone: a bottom sheet
// with the cards in a row you swipe. Closes with the X, the backdrop, the Escape key or the handle of the sheet. Prices are the Home prices (30% off).
const A = '/assets/sesame';
export const STARTER = { // the Toddlers' Starter Pack is not in the catalog of the Home (data/products.js), so it is described here (price and rating of its PDP, data/pdp/toddlerTlcStarterPack.js)
  handle: 'toddler-tlc-starter-pack', title: "Toddlers' Starter Pack", pdpTitle: "Toddlers' TLC Starter Pack", group: 'toddlers', category: 'starter', price: 88, rating: 4.75, reviews: 255,
  blurb: 'Both together, for daily nutrition and gut health.', // invented, pending owner review
};
const withUrl = (p, url) => ({ ...p, url });
const ITEMS = [
  { product: () => withUrl(getProduct('the-no-junk-toddlers-multivitamin'), '/explorations/sesame-toddlers-multi?sesame=1'), image: customImg('ss-card-multi.jpg'), color: '#d4f5df' },
  { product: () => withUrl(getProduct('toddlers-3-in-1-probiotic'), '/explorations/sesame-toddlers-probiotic?sesame=1'), image: customImg('ss-card-probiotic.jpg'), color: '#ffe0ec' },
  { product: () => withUrl(STARTER, '/explorations/sesame-toddlers-bundle?sesame=1'), image: customImg('ss-card-pack.jpg'), color: '#e8dcfa' },
];

export default function LimitedModal({ open, onClose }) {
  const box = useRef(null);
  const last = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    last.current = document.activeElement;
    document.body.classList.add('ss-limm-open');
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => box.current?.querySelector('.ss-limm__close')?.focus(), 60);
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('ss-limm-open'); window.clearTimeout(t); last.current?.focus?.(); };
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(
    <div className="ss-limm" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="ss-limm__sheet" role="dialog" aria-modal="true" aria-labelledby="ss-limm-title" ref={box}>
        <span className="ss-limm__handle" aria-hidden="true" />
        <button type="button" className="ss-limm__close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 12 12" width="14" height="14" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
        <header className="ss-limm__head">
          <div className="ss-limm__sky" aria-hidden="true">
            <img className="ss-limm__cloud ss-limm__cloud--1" src={`${A}/park/p-cloud1.webp`} alt="" draggable="false" />
            <img className="ss-limm__cloud ss-limm__cloud--2" src={`${A}/park/p-cloud3.webp`} alt="" draggable="false" />
            <img className="ss-limm__cloud ss-limm__cloud--3" src={`${A}/park/p-cloud5.webp`} alt="" draggable="false" />
            <span className="ss-limm__hill ss-limm__hill--back" />
            <span className="ss-limm__hill ss-limm__hill--front" />
            <span className="ss-limm__char ss-limm__char--elmo"><img src={`${A}/characters/elmo-wave.svg`} alt="" draggable="false" /></span>
            <span className="ss-limm__char ss-limm__char--bigbird"><img src={`${A}/characters/bigbird.svg`} alt="" draggable="false" /></span>
          </div>
          <div className="ss-limm__headtext">
          <img className="ss-limm__logo" src={LOGO} alt="" aria-hidden="true" draggable="false" />
          <h2 className="ss-limm__title" id="ss-limm-title"><span className="ss-limm__sr">Sesame Street </span>New <strong>Limited Edition</strong></h2>
          <p className="ss-limm__sub">Pick the one you want, or take both in the Starter Pack.</p>
          </div>
        </header>
        <div className="ss-limm__list pbfcm-carousel--alt">
          {ITEMS.map((it) => (
            <div className="ss-limm__item" key={it.image} style={{ '--limm-bg': it.color }}>
              <AltProductCard product={it.product()} customImage={it.image} badgeColor={it.color} discount={DEFAULT_DISCOUNT} useShortName />
            </div>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
