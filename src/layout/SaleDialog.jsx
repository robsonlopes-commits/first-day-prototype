import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import SiteLink from './SiteLink.jsx';
import { extImg } from '../lib/assets.js';
import './styles/sale-dialog.css';

// The "Limited Time Offers" dialog that the announcement bar opens on the live site (sale-dialog in sections/announcement-bar-v2.liquid). The words, the four cards and the two links are the live
// ones (read from firstday.com on 2026-11-24; the markup and the CSS were re-read on 2026-12-07, the words and pictures had not changed); the four pictures are the live files (public/assets/ext/firstday.com/cdn/shop/files/).
const IMG = (n) => extImg(`firstday.com/cdn/shop/files/${n}`);
export const CARDS = [
  { title: 'Build Your Bundle', text: 'Unlock savings & gifts with a personalized bundle.', image: IMG('teens-complete-bundle.png'), alt: 'Four First Day supplement tubes arranged in a row on a light blue background. The tubes are white with colorful labels in green, teal, purple, and red, and feature the First Day brand name and product names: Daily Focus Brain Support, The Multi, Nighttime Reset Magnesium, and Pre-Post Probiotic.', cta: 'Build Your Bundle', href: '/pages/bundle-quiz' },
  { title: 'Save 30% When You Subscribe', text: 'Use code BUNDLEBUILDER. Volume pricing and free gifts only apply on the bundle builder.', image: IMG('gummies-vertical-blue.jpg'), alt: 'Save 30% When You Subscribe', cta: 'Shop', href: '/pages/sale' },
  { title: 'Free Shipping', text: "When you subscribe, you'll receive FREE shipping on your first order.", image: IMG('freeshipping.png'), alt: 'Free shipping text with a box icon on a blue background' },
  { title: 'More VIP Perks', text: 'Earn Reward Points on every purchase when you join our VIP Program.', image: IMG('fd-rewards.png'), alt: 'First Day Rewards logo with two colorful buttons on a light blue background' },
];

// `heading`, `subheading` and `className` let a page change the words and the look (the Sesame Street pages). `cards` lets a page swap a card (the Sesame Street Home replaces the first one). A card has an `image` or an `art` (React node drawn in the picture frame), and its button sits over the picture (default) or
// below the text (`ctaBelow`).
export default function SaleDialog({ open, onClose, cards = CARDS, heading = 'Limited Time Offers', subheading = 'Exclusive to Firstday.com', className = '' }) {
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
    <div className={`sale-dialog sale-dialog--cols-4 active${className ? ` ${className}` : ''}`}>
      <div className="sale-dialog__overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <div className="sale-dialog__container" role="dialog" aria-modal="true" aria-labelledby="sale-dialog-title" ref={box}>
          <div className="sale-dialog__scrollable">
            <div className="sale-dialog__header">
              <div>
                <h2 className="sale-dialog__heading" id="sale-dialog-title">{heading}</h2>
                <p className="sale-dialog__subheading">{subheading}</p>
              </div>
              <button type="button" className="sale-dialog__close" onClick={onClose} aria-label="Close dialog">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M14.9928 5.14423C15.1851 4.95192 15.4968 4.95192 15.6891 5.14423C15.8814 5.33654 15.8814 5.64826 15.6891 5.84055L11.113 10.4167L15.6891 14.9928C15.8814 15.1851 15.8814 15.4968 15.6891 15.6891C15.4968 15.8814 15.1851 15.8814 14.9928 15.6891L10.4167 11.113L5.84055 15.6891C5.64826 15.8814 5.33654 15.8814 5.14423 15.6891C4.95192 15.4968 4.95192 15.1851 5.14423 14.9928L9.72035 10.4167L5.14423 5.84055C4.95192 5.64825 4.95192 5.33653 5.14423 5.14423C5.33653 4.95192 5.64825 4.95192 5.84055 5.14423L10.4167 9.72035L14.9928 5.14423Z" fill="#2C3D50" />
                </svg>
              </button>
            </div>
            <div className="sale-dialog__content">
              <div className="sale-dialog__offers">
                {cards.map((c) => (
                  <div className={`sale-offer-card${c.cta && !c.ctaBelow ? ' sale-offer-card--button-overlay' : ''}${c.className ? ` ${c.className}` : ''}`} key={c.title}>
                    <div className="sale-offer-card__image">
                      {c.art || <img src={c.image} alt={c.alt} loading="lazy" draggable="false" />}
                      {c.cta && !c.ctaBelow && <SiteLink href={c.href} className="sale-offer-card__button sale-offer-card__button--overlay" onClick={onClose}>{c.cta}</SiteLink>}
                    </div>
                    <div className="sale-offer-card__content">
                      <div className="sale-offer-card__text">
                        <h3 className="sale-offer-card__title">{c.title}</h3>
                        <div className="sale-offer-card__description"><div className="metafield-rich_text_field"><p>{c.text}</p></div></div>
                      </div>
                      {c.cta && c.ctaBelow && <SiteLink href={c.href} className="sale-offer-card__button" onClick={onClose}>{c.cta}</SiteLink>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
