import { useCallback, useEffect, useRef, useState } from 'react';
import { Char, Bubble } from './ss.jsx';
import './sesame.css';
import './elmoPeek.css';

// EXPLORATION Sesame Street (the Home): Elmo peeks in from the RIGHT edge of the screen every now and then, says hello and tells the shopper there is news. A click on him (or on the
// bubble) scrolls to the Limited Edition banner (the news) and wakes its characters up; the X closes him for the rest of the visit. Sesame Workshop guidelines: only a generic, true to the
// character line (no product, no CTA word about the shop), he is right side up, he is not flipped and he is cropped by the edge of the screen (a surface), not floating.
// Reduced motion: no slide, he just appears. He does not come when the banner is already on screen, when the tab is hidden, or after the shopper closed him or followed him.
const KEY = 'ss-peek-done';
const FIRST_MS = 1000; const EVERY_MS = 32000; const STAY_MS = 10000;
const SKIP_NEAR_BANNER = false; // TEMPORARY (testing): true = he does not come while the banner is already on screen (on a tall screen the banner is on screen at the top of the page, so he never came)
const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const REMEMBER = false; // TEMPORARY (the owner wants to see him on every visit while the page is being worked on): true = a shopper who closed him or followed him does not see him again in this tab
const read = () => { if (!REMEMBER) return false; try { return window.sessionStorage.getItem(KEY) === '1'; } catch { return false; } };
const write = () => { if (!REMEMBER) return; try { window.sessionStorage.setItem(KEY, '1'); } catch { /* private mode: it just comes again after a reload */ } };

export default function ElmoPeek({ target = '.ss-lim' }) {
  const [on, setOn] = useState(false);
  const [shown, setShown] = useState(0); // counts the visits, so the bubble pops again each time
  const [gone, setGone] = useState(() => read());
  const timers = useRef([]);
  const onRef = useRef(false);
  const clear = () => { timers.current.forEach(window.clearTimeout); timers.current = []; };
  useEffect(() => { onRef.current = on; }, [on]);

  const bannerOnScreen = useCallback(() => {
    const el = document.querySelector(target); if (!el) return false;
    const r = el.getBoundingClientRect(); return r.top < window.innerHeight * 0.8 && r.bottom > window.innerHeight * 0.2;
  }, [target]);

  useEffect(() => {
    if (gone) return undefined;
    const show = () => {
      if (!document.hidden && !onRef.current && !(SKIP_NEAR_BANNER && bannerOnScreen())) {
        setOn(true); setShown((n) => n + 1);
        timers.current.push(window.setTimeout(() => setOn(false), STAY_MS));
        timers.current.push(window.setTimeout(show, EVERY_MS));
      } else {
        timers.current.push(window.setTimeout(show, 4000)); // not now (banner on screen or tab hidden): try again soon
      }
    };
    timers.current.push(window.setTimeout(show, FIRST_MS));
    return clear;
  }, [gone, bannerOnScreen]);

  const follow = () => {
    write(); setOn(false); setGone(true); clear();
    const el = document.querySelector(target);
    if (!el) return;
    el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' });
    window.setTimeout(() => window.dispatchEvent(new CustomEvent('ss:lim-wow')), reduced() ? 0 : 650);
  };
  const close = (e) => { e.stopPropagation(); write(); setOn(false); setGone(true); clear(); };

  if (gone && !on) return null;
  return (
    <div className="ss-page ss-peek-root">
      <aside className={`ss-peek${on ? ' is-on' : ''}`} aria-hidden={!on} aria-label="Elmo says hello">
        <Bubble key={on ? `on${shown}` : 'idle'} tail="right" className="ss-peek__bubble">
          <button type="button" className="ss-peek__say" onClick={follow} tabIndex={on ? 0 : -1}>
            <strong>Hey, neighbor!</strong> We have news! Tap to discover!
          </button>
          <button type="button" className="ss-peek__x" onClick={close} aria-label="Close" tabIndex={on ? 0 : -1}>
            <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </Bubble>
        <button type="button" className="ss-peek__elmo" onClick={follow} aria-label="Elmo has news, tap to discover it" tabIndex={on ? 0 : -1}>
          <Char n="elmo-lie" className="ss-peek__img" />
        </button>
      </aside>
    </div>
  );
}
