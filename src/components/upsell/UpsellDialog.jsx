import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import FdInfoModal from '../FdInfoModal.jsx';
import { getProduct } from '../../data/products.js';
import { ROUTINE, DEMO_ORDER, DEMO_LABEL, CLASSIC_TAB_LABEL, TAB_OF } from '../../data/upsellDialog.js';
import '../../layout/styles/fd-tabs-v3.css';
import './upsellDialog.css';

// The dialog production opens on a PDP when Add To Cart is clicked, before the cart (<upsell-dialog>). Two looks, as live (see data/upsellDialog.js):
//   classic  dark header "More Health Benefits, More Savings" + close button, "Maximize Your Savings" cards, audience tabs when two or more audiences have cards
//   routine  white header, "Black Friday Special" stack + "Or Shop For The Family" tabs (Kids' Multivitamin PDP)
// "Add To Cart" adds the product of the PDP plus the cards the shopper picked; "No thanks, continue" adds only the product; Escape or a click on the dark overlay closes without adding.
const money = (cents) => `$${(cents / 100).toFixed(2)}`;
const PLUS = <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>;
const MINUS = <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>;
const GIFT = <svg className="upsell-dialog__header-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 12V22H4V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M22 7H2V12H22V7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M12 22V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M12 7H7.5C6.83696 7 6.20107 6.73661 5.73223 6.26777C5.26339 5.79893 5 5.16304 5 4.5C5 3.83696 5.26339 3.20107 5.73223 2.73223C6.20107 2.26339 6.83696 2 7.5 2C11 2 12 7 12 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M12 7H16.5C17.163 7 17.7989 6.73661 18.2678 6.26777C18.7366 5.79893 19 5.16304 19 4.5C19 3.83696 18.7366 3.20107 18.2678 2.73223C17.7989 2.26339 17.163 2 16.5 2C13 2 12 7 12 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const MAX = 5;

// the "info" panel of a card: the product of the catalog (title, blurb, pictures)
const infoOf = (it) => {
  const p = getProduct(it.handle);
  return { title: p ? p.pdpTitle : it.title, description: `<p>${(p && p.blurb) || it.desc}</p>`, images: p && p.images && p.images.length ? p.images : [it.image] };
};

function Stepper({ title, qty, onChange }) {
  return (
    <div className="upsell-dialog__upsell-quantity" role="group" aria-label={`Quantity for ${title}`}>
      <button type="button" className={`upsell-dialog__qty-btn upsell-dialog__qty-btn--minus${qty > 0 ? ' active' : ''}`} aria-label="Decrease quantity" disabled={qty === 0} onClick={() => onChange(qty - 1)}>{MINUS}</button>
      <span className="upsell-dialog__qty-display" aria-live="polite" aria-atomic="true">{qty}</span>
      <button type="button" className="upsell-dialog__qty-btn upsell-dialog__qty-btn--plus" aria-label="Increase quantity" disabled={qty >= MAX} onClick={() => onChange(qty + 1)}>{PLUS}</button>
    </div>
  );
}

export default function UpsellDialog({ config, onAdd, onDecline, onClose }) {
  const routine = config.mode === 'routine';
  const box = useRef(null);
  const last = useRef(null);
  const [qty, setQty] = useState({});
  const [info, setInfo] = useState(null); // { items: [item], index } or null
  const cards = routine ? ROUTINE.family : config.cards;
  const tabs = useMemo(() => {
    if (routine) return ROUTINE.tabs.map(([k, label]) => [k, label]);
    const present = DEMO_ORDER.filter((d) => cards.some((c) => TAB_OF(c.demo) === d));
    return present.length >= 2 ? present.map((d) => [d, CLASSIC_TAB_LABEL[d] || DEMO_LABEL[d]]) : [];
  }, [routine, cards]);
  const [tab, setTab] = useState(() => {
    const a = config.audience;
    return tabs.some(([k]) => k === a) ? a : (tabs[0] ? tabs[0][0] : null);
  });
  const shown = tab ? cards.filter((c) => TAB_OF(c.demo) === tab) : cards;
  const setQ = (id, n) => setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(MAX, n)) }));

  useEffect(() => {
    last.current = document.activeElement;
    document.body.classList.add('upsell-dialog-open');
    const onKey = (e) => { if (e.key === 'Escape' && !info) onClose(); };
    document.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => box.current?.querySelector('.upsell-dialog__btn-primary')?.focus({ preventScroll: true }), 80);
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('upsell-dialog-open'); window.clearTimeout(t); last.current?.focus?.({ preventScroll: true }); };
  }, [onClose, info]);

  const selections = () => {
    const out = [];
    if (routine && (qty[ROUTINE.stack.id] || 0) > 0) {
      ROUTINE.stack.items.forEach((h) => { const it = ROUTINE.family.find((f) => f.handle === h); if (it) out.push({ item: it, qty: qty[ROUTINE.stack.id] }); });
    }
    cards.forEach((c) => { if ((qty[c.id] || 0) > 0) out.push({ item: c, qty: qty[c.id] }); });
    return out;
  };
  const submit = () => onAdd(selections());
  const openInfo = (items, index = 0) => setInfo({ items, index });
  const cur = info ? info.items[info.index] : null;

  const family = (it) => (
    <article key={it.id} className={`upsell-routine__family-card${(qty[it.id] || 0) > 0 ? ' is-selected' : ''}`} data-product-id={it.id}>
      <button type="button" className="upsell-routine__product-image" onClick={() => openInfo([it])} aria-label={`Details: ${it.title}`}><img src={it.image} alt="" loading="lazy" /><span aria-hidden="true">i</span></button>
      <div className="upsell-routine__product-copy">
        <button type="button" onClick={() => openInfo([it])}>{it.title}</button>
        <p>{it.desc}</p>
        <div className="upsell-routine__prices"><strong>{money(it.now)}</strong><s>{money(it.was)}</s></div>
      </div>
      <Stepper title={it.title} qty={qty[it.id] || 0} onChange={(n) => setQ(it.id, n)} />
    </article>
  );

  const classic = (it) => (
    <div key={it.id} className={`upsell-dialog__upsell-card${(qty[it.id] || 0) > 0 ? ' upsell-dialog__upsell-card--selected' : ''}`} data-product-id={it.id}>
      <div className="upsell-dialog__upsell-product">
        <div className="upsell-dialog__upsell-image"><img className="upsell-dialog__upsell-img" src={it.image} alt={it.title} loading="lazy" width="48" height="48" /></div>
        <div className="upsell-dialog__upsell-info">
          <h4 className="upsell-dialog__upsell-title">{it.title}</h4>
          <p className="upsell-dialog__upsell-description">{it.desc}</p>
          <button type="button" className="upsell-dialog__upsell-info-link" onClick={() => openInfo([it])}>Learn More</button>
        </div>
      </div>
      <div className="upsell-dialog__upsell-controls">
        <div className="upsell-dialog__upsell-price-box"><span className="upsell-dialog__upsell-price-compare">{money(it.was)}</span><span className="upsell-dialog__upsell-price-final igPrice">{money(it.now)}</span></div>
        <Stepper title={it.title} qty={qty[it.id] || 0} onChange={(n) => setQ(it.id, n)} />
      </div>
    </div>
  );

  const stack = ROUTINE.stack;
  const stackQty = qty[stack.id] || 0;
  const stackItems = stack.items.map((h) => ROUTINE.family.find((f) => f.handle === h)).filter(Boolean);

  return createPortal(
    <div className={`upsell-dialog${routine ? ' upsell-dialog--routine' : ''}`} role="dialog" aria-modal="true" aria-labelledby="upsell-dialog-title">
      <div className="upsell-dialog__overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <div className="upsell-dialog__container" ref={box}>
          <div className="upsell-dialog__header">
            <h2 id="upsell-dialog-title" className="upsell-dialog__header-title">{routine ? ' ' : <>{GIFT}More Health Benefits, More Savings</>}</h2>
            {!routine && (
              <button type="button" className="upsell-dialog__close" aria-label="Close dialog" onClick={onClose}>
                <svg className="upsell-dialog__close-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            )}
          </div>
          <div className="upsell-dialog__scrollable">
            <div className="upsell-dialog__upsell-section">
              {!routine && <h3 className="upsell-dialog__upsell-header">⚡️ Maximize Your Savings with These Deals ⚡️</h3>}
              {!routine && tabs.length > 1 && (
                <div className="upsell-dialog__demo-tabs fd-tabs-v3 fd-tabs-v3--small" role="tablist">
                  {tabs.map(([k, label]) => <button key={k} type="button" role="tab" aria-selected={k === tab} className={`fd-tabs-v3__item${k === tab ? ' fd-tabs-v3__item--active' : ''}`} onClick={() => setTab(k)}>{label}</button>)}
                </div>
              )}
              <div className="upsell-dialog__upsell-cards">
                {routine ? (
                  <>
                    <section className="upsell-routine__stacks">
                      <h3>{ROUTINE.heading}</h3>
                      <p className="upsell-routine__subtitle">{ROUTINE.subtitle}</p>
                      <article className={`upsell-routine__stack${stackQty > 0 ? ' is-selected' : ''}`} data-product-id={stack.id}>
                        <span className="upsell-routine__best">{stack.best}</span>
                        <button type="button" className="upsell-routine__summary" onClick={() => openInfo(stackItems)}>
                          <span className="upsell-routine__images">{stack.images.map((s) => <img key={s} src={s} alt="" />)}</span>
                          <span><strong>{stack.title} <span aria-hidden="true">i</span></strong><small>{stack.sub}</small></span>
                        </button>
                        <p>{stack.desc}</p>
                        <div className="upsell-routine__bottom">
                          <div className="upsell-routine__prices"><strong>+{money(Math.round(stack.now * 100))}</strong><s>{money(Math.round(stack.was * 100))}</s><span>Save {money(Math.round(stack.save * 100))}</span></div>
                          <Stepper title={stack.title} qty={stackQty} onChange={(n) => setQ(stack.id, n)} />
                        </div>
                      </article>
                    </section>
                    <section className="upsell-routine__family">
                      <h3>{ROUTINE.familyHeading}</h3>
                      <div className="upsell-routine__tabs" role="tablist">
                        {tabs.map(([k, label]) => <button key={k} type="button" role="tab" aria-selected={k === tab} onClick={() => setTab(k)}>{label}</button>)}
                      </div>
                      {shown.map(family)}
                    </section>
                  </>
                ) : shown.map(classic)}
              </div>
            </div>
          </div>
          <div className="upsell-dialog__footer">
            <button type="button" className="upsell-dialog__btn-primary" onClick={submit}>
              <span>{routine ? 'Add To Cart' : 'Add to cart'}</span><span className="upsell-dialog__btn-primary-arrow" aria-hidden="true">→</span>
            </button>
            <button type="button" className="upsell-dialog__btn-secondary" onClick={onDecline}>{routine ? 'No, Thanks. Continue' : 'No thanks, continue'}</button>
          </div>
        </div>
      </div>
      <FdInfoModal
        open={!!cur} onClose={() => setInfo(null)}
        {...(info && info.items.length > 1
          ? { tabs: info.items.map((it) => ({ id: it.id, label: it.title.replace(/^First Day - /, '').replace(/ 3-in-1 Pre\+ Post\+ Probiotic/, ' Probiotic+').replace(/^Kids’ Nighttime Reset /, 'Kids’ '), product: infoOf(it), offer: { price: it.now, compare: it.was } })), defaultTab: info.index, footer: { label: 'Add to cart', onClick: () => { setQ(stack.id, stackQty + 1); setInfo(null); } } }
          : { product: cur ? infoOf(cur) : null, offer: cur ? { price: cur.now, compare: cur.was } : null, onAdd: () => { if (cur) setQ(cur.id, (qty[cur.id] || 0) + 1); setInfo(null); } })}
      />
    </div>,
    document.body,
  );
}
