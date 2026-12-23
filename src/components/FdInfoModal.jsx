import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Img from './Img.jsx';
import './fdInfoModal.css';

// snippets/info-modal.liquid (window.FDInfoModal): reusable product "info" panel, slide-in from the right on desktop / slide-up on mobile.
// The theme fetches /products/<handle>.js on open; here the caller passes the product data:
//   product = { title, description (HTML), images: [url] },  offer = { price, compare } in cents,  onAdd() -> "Add to cart" action.
// Pack mode (as the bundle builder quiz pack info): pass tabs = [{ id, label, product, offer }] instead of product/offer to get one tab per product of the pack,
// and footer = { label, onClick } for the sticky button under the content ("Choose the 2 Pack"). defaultTab = the index the tabs open on.
// motion="up": the panel always moves in from the bottom (the default drawer comes from the right on desktop), slower and softer.
// motion="soft": the default places (bottom sheet on mobile, drawer from the right on desktop), with the same slower and softer ease.
// children replaces the product layout with custom content (product then only gives the dialog its title); className goes on the dialog so that content can restyle the panel.
// dragToClose: on phones the sheet follows the finger (or the mouse) when pulled down and closes past 100px or with a quick flick. Its content only takes over once it is scrolled to the top.
// Rendered in a portal on <body> (#fd-info-modal) like the theme shell; Escape / overlay / X close it.
const MAX_IMAGES = 6;
const money = (cents) => `$${((Number(cents) || 0) / 100).toFixed(2)}`;

export default function FdInfoModal({ open, onClose, product, offer, onAdd, addLabel = 'Add to cart', tabs, footer, defaultTab = 0, motion, className, children, dragToClose }) {
  const [mounted, setMounted] = useState(false);
  const [state, setState] = useState('closed');
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState(defaultTab);
  const lastTabs = useRef(null);
  const lastFooter = useRef(null);
  const last = useRef(null);
  const lastOffer = useRef(null);
  const trackRef = useRef(null);
  const closeRef = useRef(null);
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const lastChildren = useRef(null);
  const lastClassName = useRef(className);
  if (children) { lastChildren.current = children; lastClassName.current = className; }
  const cur = tabs && tabs.length ? (tabs[tab] || tabs[0]) : null;
  if (cur) { last.current = cur.product; lastOffer.current = cur.offer; }
  else if (product) { last.current = product; lastOffer.current = offer; }
  if (cur || product) { lastTabs.current = cur ? tabs : null; lastFooter.current = footer || null; }

  useEffect(() => {
    if (open) { setMounted(true); setIndex(0); setTab(defaultTab); return undefined; }
    setState('closed');
    const t = setTimeout(() => setMounted(false), motion ? 440 : 320);
    return () => clearTimeout(t);
  }, [open]);
  // The panel only moves in once it is in the page, its photo is decoded (200ms at most) and a frame of it was drawn off screen.
  // Counting frames from before it existed let it sometimes show up already open, with no motion.
  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !mounted || !panel) return undefined;
    let live = true; let raf = 0; let wait = 0;
    const photos = [...panel.querySelectorAll('img:not([loading="lazy"])')].map((img) => (img.decode ? img.decode().catch(() => {}) : null));
    Promise.race([Promise.all(photos), new Promise((done) => { wait = setTimeout(done, 200); })]).then(() => {
      if (!live) return;
      panel.getBoundingClientRect(); // computes the off screen position the motion starts from
      raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => setState('open')); });
    });
    return () => { live = false; clearTimeout(wait); cancelAnimationFrame(raf); };
  }, [open, mounted]);
  useEffect(() => {
    document.body.classList.toggle('fd-info-modal-open', open);
    if (open && state === 'open' && closeRef.current) closeRef.current.focus({ preventScroll: true });
    return () => document.body.classList.remove('fd-info-modal-open');
  }, [open, state]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose(); } };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [open, onClose]);
  useEffect(() => { if (trackRef.current) trackRef.current.scrollLeft = 0; setIndex(0); }, [cur ? cur.id : product && product.title]);
  useEffect(() => {
    const panel = panelRef.current;
    if (!dragToClose || !open || !mounted || !panel) return undefined;
    const overlay = panel.previousElementSibling;
    const content = panel.querySelector('.fd-info-modal__content');
    const reset = () => { panel.style.transition = ''; panel.style.transform = ''; overlay.style.transition = ''; overlay.style.opacity = ''; };
    reset(); // a sheet dragged away and opened again must not keep the old position
    let from = null; let dy = 0; let dragging = false; let last = null; let speed = 0;
    const start = (x, y) => { if (window.matchMedia('(max-width: 749px)').matches) { from = { x, y }; dy = 0; dragging = false; speed = 0; last = { y, t: performance.now() }; } };
    const move = (x, y) => {
      if (!from) return false;
      if (!dragging) {
        if (y - from.y < 6 || y - from.y < Math.abs(x - from.x) || content.scrollTop > 0) return false;
        dragging = true; from = { x, y };
        panel.style.transition = 'none'; overlay.style.transition = 'none';
      }
      const now = performance.now();
      if (now > last.t) speed = (y - last.y) / (now - last.t);
      last = { y, t: now };
      dy = Math.max(0, y - from.y);
      panel.style.transform = `translateY(${dy}px)`;
      overlay.style.opacity = String(0.5 * (1 - Math.min(dy / panel.offsetHeight, 1)));
      return true;
    };
    const end = () => {
      const was = dragging;
      from = null; dragging = false;
      if (!was) return;
      panel.style.transition = ''; overlay.style.transition = '';
      if (dy > 100 || (dy > 30 && speed > 0.5)) { panel.style.transform = 'translateY(100%)'; overlay.style.opacity = '0'; onCloseRef.current(); } else { panel.style.transform = ''; overlay.style.opacity = ''; }
    };
    const touchStart = (e) => { if (e.touches.length === 1) start(e.touches[0].clientX, e.touches[0].clientY); };
    const touchMove = (e) => { if (move(e.touches[0].clientX, e.touches[0].clientY) && e.cancelable) e.preventDefault(); };
    const mouseMove = (e) => { move(e.clientX, e.clientY); };
    const mouseUp = () => { window.removeEventListener('pointermove', mouseMove); window.removeEventListener('pointerup', mouseUp); end(); };
    const mouseDown = (e) => { if (e.pointerType === 'touch' || e.button !== 0) return; start(e.clientX, e.clientY); window.addEventListener('pointermove', mouseMove); window.addEventListener('pointerup', mouseUp); };
    panel.addEventListener('touchstart', touchStart, { passive: true });
    panel.addEventListener('touchmove', touchMove, { passive: false });
    panel.addEventListener('touchend', end);
    panel.addEventListener('touchcancel', end);
    panel.addEventListener('pointerdown', mouseDown);
    return () => {
      panel.removeEventListener('touchstart', touchStart); panel.removeEventListener('touchmove', touchMove); panel.removeEventListener('touchend', end); panel.removeEventListener('touchcancel', end);
      panel.removeEventListener('pointerdown', mouseDown); window.removeEventListener('pointermove', mouseMove); window.removeEventListener('pointerup', mouseUp);
    };
  }, [dragToClose, open, mounted]);

  const p = (cur && cur.product) || product || last.current;
  const tabList = cur ? tabs : (product ? null : lastTabs.current);
  const shownFooter = (cur || product) ? footer : lastFooter.current;
  if (!mounted || !p) return null;
  const images = (p.images || []).slice(0, MAX_IMAGES);
  const multi = images.length > 1;
  const goTo = (i) => {
    const track = trackRef.current; const slide = track && track.children[i];
    if (slide) track.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' });
  };
  const onScroll = () => { const t = trackRef.current; if (t && t.clientWidth) setIndex(Math.round(t.scrollLeft / t.clientWidth)); };
  const shownOffer = cur ? cur.offer : (product ? offer : lastOffer.current); // keep the last values while the panel slides out
  const hasCompare = shownOffer && shownOffer.compare && shownOffer.compare > shownOffer.price;

  return createPortal(
    <div id="fd-info-modal" role="dialog" aria-modal="true" aria-hidden={!open} data-state={state} className={`${tabList ? 'has-tabs ' : ''}${shownFooter ? 'has-footer ' : ''}${motion === 'up' ? 'fd-info-modal--up' : motion === 'soft' ? 'fd-info-modal--soft' : ''} ${lastClassName.current || ''}`.trim() || undefined} aria-label={`${p.title} information`}>
      <div className="fd-info-modal__overlay" data-fd-info-modal-close tabIndex={-1} onClick={onClose} />
      <div className="fd-info-modal__panel" role="document" ref={panelRef}>
        <span className="fd-info-modal__grabber" aria-hidden="true" />
        <div className="fd-info-modal__head">
          <div className="fd-info-modal__tabs" role="tablist" hidden={!tabList}>
            {tabList && tabList.map((t, i) => (
              <button key={t.id} type="button" className="fd-info-modal__tab" role="tab" aria-selected={cur ? t.id === cur.id : i === 0} tabIndex={cur && t.id === cur.id ? 0 : -1} onClick={() => setTab(i)}><span>{t.label}</span></button>
            ))}
          </div>
          <button type="button" className="fd-info-modal__close" ref={closeRef} aria-label="Close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
        <div className="fd-info-modal__content">
          {children || lastChildren.current || (
          <div className="fd-info-modal__product">
            <div className="fd-info-modal__gallery">
              <div className="fd-info-modal__track" ref={trackRef} onScroll={onScroll}>
                {images.map((src, i) => <figure key={src} className="fd-info-modal__slide"><Img src={src} alt={p.title} loading={i ? 'lazy' : 'eager'} /></figure>)}
              </div>
              {multi ? (
                <>
                  <button type="button" className="fd-info-modal__nav fd-info-modal__nav--prev" aria-label="Previous" onClick={() => goTo(Math.max(0, index - 1))}>‹</button>
                  <button type="button" className="fd-info-modal__nav fd-info-modal__nav--next" aria-label="Next" onClick={() => goTo(Math.min(images.length - 1, index + 1))}>›</button>
                  <div className="fd-info-modal__dots">
                    {images.map((src, i) => <button key={src} type="button" className="fd-info-modal__dot" aria-label={`Slide ${i + 1}`} aria-current={i === index} onClick={() => goTo(i)} />)}
                  </div>
                </>
              ) : null}
            </div>
            {multi ? (
              <div className="fd-info-modal__thumbs">
                {images.map((src, i) => <button key={src} type="button" className="fd-info-modal__thumb" aria-current={i === index} onClick={() => goTo(i)}><Img src={src} alt="" loading="lazy" /></button>)}
              </div>
            ) : null}
            <div className="fd-info-modal__body">
              <h3 className="fd-info-modal__title">{p.title}</h3>
              {shownOffer ? (
                <div className="fd-info-modal__price">
                  <span className="fd-info-modal__price-current">{money(shownOffer.price)}</span>
                  {hasCompare ? <span className="fd-info-modal__price-compare"><s>{money(shownOffer.compare)}</s></span> : null}
                </div>
              ) : null}
              {p.description ? <div className="fd-info-modal__description rte" dangerouslySetInnerHTML={{ __html: p.description }} /> : null}
              {onAdd ? (
                <div className="fd-info-modal__actions">
                  <button type="button" className="PBFCM-PDP-cart-summary__button fd-info-modal__add" onClick={() => { onAdd(); onClose(); }}>
                    <strong className="PBFCM-PDP-cart-summary__button-text">{addLabel}</strong>
                  </button>
                </div>
              ) : null}
            </div>
          </div>
          )}
        </div>
        {shownFooter ? (
          <div className="fd-info-modal__footer">
            <button type="button" className="fd-info-modal__choose" onClick={() => { shownFooter.onClick(); onClose(); }}>{shownFooter.label}</button>
          </div>
        ) : <div className="fd-info-modal__footer" hidden />}
      </div>
    </div>,
    document.body,
  );
}
