import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import SiteLink from './SiteLink.jsx';
import { extImg } from '../lib/assets.js';
import './styles/sale-dialog.css';

// The "Limited Time Offers" dialog that the announcement bar opens on the live site (sale-dialog in sections/announcement-bar-v2.liquid). The words, the four cards and the two links are the live
// ones (read from firstday.com on 2026-11-24); the four pictures are the live files (public/assets/ext/firstday.com/cdn/shop/files/).
const IMG = (n) => extImg(`firstday.com/cdn/shop/files/${n}`);
const CARDS = [
  { title: 'Build Your Bundle', text: 'Unlock savings & gifts with a personalized bundle.', image: IMG('teens-complete-bundle.png'), alt: 'Four First Day teen bottles', cta: 'Build Your Bundle', href: '/pages/bundle-quiz' },
  { title: 'Save 30% When You Subscribe', text: 'Use code BUNDLEBUILDER. Volume pricing and free gifts only apply on the bundle builder.', image: IMG('gummies-vertical-blue.jpg'), alt: 'Orange First Day gummies on a green background', cta: 'Shop', href: '/pages/sale' },
  { title: 'Free Shipping', text: "When you subscribe, you'll receive FREE shipping on your first order.", image: IMG('freeshipping.png'), alt: 'Free shipping' },
  { title: 'More VIP Perks', text: 'Earn Reward Points on every purchase when you join our VIP Program.', image: IMG('fd-rewards.png'), alt: 'First Day Rewards' },
];

export default function SaleDialog({ open, onClose }) {
  const box = useRef(null);
  const last = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    last.current = document.activeElement;
    document.body.classList.add('fd-sale-dialog-open');
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => box.current?.querySelector('.sale-dialog__close')?.focus(), 60);
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('fd-sale-dialog-open'); window.clearTimeout(t); last.current?.focus?.(); };
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(
    <div className="sale-dialog" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sale-dialog__panel" role="dialog" aria-modal="true" aria-labelledby="sale-dialog-title" ref={box}>
        <div className="sale-dialog__scrollable">
          <div className="sale-dialog__header">
            <div>
              <h2 className="sale-dialog__title" id="sale-dialog-title">Limited Time Offers</h2>
              <p className="sale-dialog__sub">Exclusive to Firstday.com</p>
            </div>
            <button type="button" className="sale-dialog__close" onClick={onClose} aria-label="Close">
              <svg viewBox="0 0 12 12" width="14" height="14" aria-hidden="true"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
            </button>
          </div>
          <div className="sale-dialog__grid">
            {CARDS.map((c) => (
              <article className="sale-dialog__card" key={c.title}>
                <div className="sale-dialog__media">
                  <img src={c.image} alt={c.alt} loading="lazy" draggable="false" />
                  {c.cta && <SiteLink href={c.href} className="sale-dialog__cta" onClick={onClose}>{c.cta}</SiteLink>}
                </div>
                <div className="sale-dialog__body">
                  <h3 className="sale-dialog__card-title">{c.title}</h3>
                  <p className="sale-dialog__card-text">{c.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
