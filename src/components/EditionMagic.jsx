import { useLayoutEffect, useMemo, useRef } from 'react';
import './EditionMagic.css';

// The spell that turns the page into the Sesame Street edition: the Sesame Street bottle of the picker card takes off, flies to the middle of the screen and shakes, fairy dust sparkles (✨) burst
// from it and twinkle around it, a soft light sweeps over the page (the page is swapped while it covers the screen, and scrolled back to the top) and the bottle vanishes into the light. The timing (ms) is
// shared with the page that owns the swap: SWAP_AT is the moment the screen is covered, END_AT the moment the overlay can go. No characters do the transition (Sesame team, 2026-12-21).
export const SWAP_AT = 1950;
export const END_AT = 3150;

const r = (i, n) => { const x = Math.sin((i + 1) * 37.7 + n * 11.3) * 10000; return x - Math.floor(x); };
const DUST = ['#ffc928', '#ff7fb8', '#b98cff', '#5cc8ff', '#ffe27a', '#ff9cc9']; // gold, pink, lilac and aqua: they read on the white light too
// the sparkles that fly out of the bottle
const BURST = Array.from({ length: 26 }, (_, i) => ({ a: Math.round((i / 26) * 360 + r(i, 1) * 12), d: 140 + Math.round(r(i, 2) * 300), s: 22 + Math.round(r(i, 3) * 30), c: DUST[i % DUST.length], t: (1.0 + r(i, 4) * 0.22).toFixed(2) }));
// the ones that twinkle around the bottle while it shakes
const AROUND = Array.from({ length: 16 }, (_, i) => ({ x: ((r(i, 5) - 0.5) * 1.1).toFixed(2), y: ((r(i, 6) - 0.5) * 1.1).toFixed(2), s: 16 + Math.round(r(i, 7) * 24), c: DUST[(i + 2) % DUST.length], t: (0.55 + r(i, 8) * 1.2).toFixed(2) }));
// and a sprinkle over the whole screen while the light sweeps
const SCREEN = Array.from({ length: 24 }, (_, i) => ({ x: Math.round(r(i, 9) * 100), y: Math.round(r(i, 10) * 100), s: 18 + Math.round(r(i, 11) * 32), c: DUST[(i + 4) % DUST.length], t: (1.35 + r(i, 12) * 1.0).toFixed(2) }));

const FALLBACK = '/assets/sesame/bottle-sesame-toddlers-probiotic.png';

export default function EditionMagic() {
  const bottle = useRef(null);
  // the picture is the one of the Sesame Street card of the picker (so every page flies its own bottle, or the pair of the Starter Pack)
  const url = useMemo(() => document.querySelector('.fd-edition__card[data-id="sesame"] .fd-edition__bottle')?.getAttribute('src') || FALLBACK, []);
  // the bottle takes off from the card of the picker: the overlay bottle starts exactly where the one in the card is, which hides while the spell runs
  useLayoutEffect(() => {
    const el = bottle.current; const src = document.querySelector('.fd-edition__card[data-id="sesame"] .fd-edition__bottle');
    if (!el) return undefined;
    const ratio = (src && src.naturalWidth && src.naturalHeight) ? src.naturalWidth / src.naturalHeight : 0.62;
    const narrow = window.innerWidth < 750;
    const h = Math.min(window.innerHeight * (narrow ? 0.3 : 0.34), (window.innerWidth * 0.7) / ratio); const w = h * ratio;
    el.style.setProperty('--bh', `${h}px`); el.style.setProperty('--bw', `${w}px`);
    if (!src) return undefined;
    const b = src.getBoundingClientRect();
    if (!b.width) return undefined;
    const k = b.height / h; // scale: the card picture is smaller
    el.style.setProperty('--sx', `${b.left + b.width / 2 - window.innerWidth / 2}px`); el.style.setProperty('--sy', `${b.top + b.height / 2 - window.innerHeight / 2}px`);
    el.style.setProperty('--ss', String(k)); el.style.setProperty('--o0', '1');
    const prev = src.style.visibility; src.style.visibility = 'hidden';
    return () => { src.style.visibility = prev; };
  }, []);
  return (
    <div className="fd-magic" role="presentation" aria-hidden="true">
      <div className="fd-magic__veil" />
      <div className="fd-magic__stage">
        <div ref={bottle} className="fd-magic__bottle"><img className="fd-magic__bottle-img" src={url} alt="" draggable="false" /></div>
        {AROUND.map((s, i) => <i key={`a${i}`} className="fd-magic__spark fd-magic__spark--twinkle" style={{ left: `calc(var(--tipx) + var(--h) * ${s.x} * 1.122)`, top: `calc(var(--tipy) - var(--h) * ${s.y})`, '--s': `${s.s}px`, background: s.c, animationDelay: `${s.t}s` }} />)}
      </div>
      <div className="fd-magic__burst" />
      <div className="fd-magic__stage">
        <div className="fd-magic__tip">
          <span className="fd-magic__ring" />
          {BURST.map((s, i) => <i key={`b${i}`} className="fd-magic__spark fd-magic__spark--burst" style={{ '--a': `${s.a}deg`, '--d': `${s.d}px`, '--s': `${s.s}px`, background: s.c, animationDelay: `${s.t}s` }} />)}
        </div>
      </div>
      <div className="fd-magic__sprinkle">
        {SCREEN.map((s, i) => <i key={`s${i}`} className="fd-magic__spark fd-magic__spark--twinkle" style={{ left: `${s.x}%`, top: `${s.y}%`, '--s': `${s.s}px`, background: s.c, animationDelay: `${s.t}s` }} />)}
      </div>
    </div>
  );
}
