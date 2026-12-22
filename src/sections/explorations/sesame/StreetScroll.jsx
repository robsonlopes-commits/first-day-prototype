import { useEffect, useRef, useState } from 'react';
import ModernWave from '../../../components/ModernWave.jsx';
import { LOGO } from './ss.jsx';
import './street.css';

// EXPLORATION Sesame Street: the street scene section (right under the buy box). A full width, full height scene made from the owner's street.svg, drawn as separate raster layers
// (public/assets/sesame/street/, cut from the SVG by z order, art never redrawn) that move while the shopper scrolls, and then a flash of fairy light (the same light and sparkles as the edition spell of the picker, EditionMagic) changes the scene to the picture of the bottles
// (sent by the team 2026-12-22; before it was an AI mockup of a family at home).
// Sesame team ruling (2026-12-21): NO zoom into the house or the window (the next scene must not look like it is "entering the world of Sesame Street"), a flash of light changes the scene instead.
// How it works: the section is a tall runway (RUNWAY of screen heights) with a sticky stage of one screen. The scroll progress P (0 to 1) drives a camera over the scene (cx, cy, zoom):
//   phase A (P 0 to A_END): the camera pans along the street while the characters hop a little towards the house and the layers move at their own speed (parallax)
//   phase B (A_END to TB_END): the camera stays where it is (never zooms). A flash of fairy light rises over the whole screen (a glow of white, lilac and pink plus four point sparkles), the picture of the inside is put under it while the screen is all white,
//                              and the flash fades away. Then the words come in (P after TB_END).
// The scene is 641 x 314 units (the viewBox of street2.svg, 24 units taller than the first street.svg: more sky and the top of the building). Everything below is in those units. Every layer is sized and moved in real pixels each frame (no big scaled
// compositor layers: a 6410 px wide world with will-change left white, unrasterized tiles at the bottom on the first scroll).
// Sesame Workshop guidelines: no character speaks or touches the product here, characters keep their size ratio, are not flipped and stay right side up.
const BASE = '/assets/sesame/street/';
// the pictures of the inside (a wide one and a tall one for phones, plain wall for the text, family at the bottom) come from the page (`pictures`). Each is a fixed cover fit of the screen (css object-position in street.css)
// seen through the glass of the window: the glass starts on the plain wall and a bit of the sofa and shows the people as it grows. The picture does not slide.
const isPhone = () => window.matchMedia('(max-width: 749px)').matches;
const SCENE = { w: 641, h: 314 };
const RUNWAY = 4.15; // screen heights of scroll (3.15 of scroll: the pan 1.85, the flash 0.7, 0.6 of rest to read)
const A_END_D = 0.587; // end of the pan (phase A)
const TB_END_D = 0.81; // end of the flash (phase B); the rest of the runway keeps the picture and its text still on screen so there is time to read them
// Phones (owner, 2026-11-25: the scenes were too long): shorter pan. Runway 3.65 (2.65 screens of scroll): A 1.4, the flash 0.6, 0.65 of rest.
// The hops follow the pan (pa), so they still finish. The CSS twin of RUNWAY_M is --ss-street-runway-m.
const RUNWAY_M = 3.65; const A_END_M = 0.528; const TB_END_M = 0.755;
const CX_START = 510; const CX_PAN_END = 150; // where the camera looks at the start and at the end of the pan (clamped to the scene)

// the layers back to front. x y w h: where the picture sits in the scene (units). f: how fast it moves with the camera (1 = like the street, less = farther away, more = closer)
const ABBY = { dx: -16, float: 11, sway: 3 }; // the fairy and her sparkles share this motion
const LAYERS = [
  { key: 'sky', x: 0, y: 0, w: 641, h: 314, f: 1 },
  { key: 'cloud1', x: 439.22, y: 79.401, w: 49.64, h: 18.34, cloud: { amp: 70, dur: 52, delay: 0 } }, // drifts left and right on its own, whatever the scroll does
  { key: 'cloud2', x: 227.558, y: 66.19, w: 32.86, h: 10.68, cloud: { amp: 90, dur: 64, delay: -14 } }, // drifts left and right on its own, whatever the scroll does
  { key: 'cloud3', x: 386.5, y: 59.541, w: 52.06, h: 19.03, cloud: { amp: 60, dur: 46, delay: -30 } }, // drifts left and right on its own, whatever the scroll does
  { key: 'cloud4', x: 547.489, y: 43.98, w: 73.55, h: 24.72, cloud: { amp: 50, dur: 58, delay: -8 } }, // drifts left and right on its own, whatever the scroll does
  { key: 'cloud5', x: 227.94, y: 0, w: 40.0, h: 10.689, cloud: { amp: 80, dur: 70, delay: -40 } }, // drifts left and right on its own, whatever the scroll does
  { key: 'far', x: 0, y: 123.279, w: 641, h: 77.71, f: 0.85 },
  { key: 'street', x: 0, y: 0, w: 641, h: 314, f: 1 },
  { key: 'fgback', x: 148.149, y: 218.85, w: 492.851, h: 95.15, f: 1.12 },
  { key: 'abby', x: 265.679, y: 39.659, w: 99.93, h: 92.059, move: ABBY },
  { key: 'spStarA', x: 356.659, y: 47.63, w: 9.1, h: 9.25, move: ABBY, tw: { dur: 1.9, delay: 0, spin: true } },
  { key: 'spStarB', x: 342.739, y: 94.35, w: 6.98, h: 7.07, move: ABBY, tw: { dur: 2.4, delay: 0.7, spin: true } },
  { key: 'spStarC', x: 362.999, y: 57.93, w: 5.45, h: 5.52, move: ABBY, tw: { dur: 1.7, delay: 1.2, spin: true } },
  { key: 'spStarD', x: 257.31, y: 120.3, w: 8.61, h: 8.6, move: ABBY, tw: { dur: 2.1, delay: 0.4, spin: true } },
  { key: 'spDotsA', x: 283.48, y: 58.509, w: 9.599, h: 15.13, move: ABBY, tw: { dur: 1.6, delay: 0.3 } },
  { key: 'spDotsB', x: 315.97, y: 41.009, w: 13.95, h: 8.05, move: ABBY, tw: { dur: 2.0, delay: 1.0 } },
  { key: 'spDotsC', x: 338.97, y: 59.11, w: 19.29, h: 47.79, move: ABBY, tw: { dur: 1.8, delay: 0.1 } },
  { key: 'spDotsD', x: 264.499, y: 91.49, w: 17.881, h: 41.65, move: ABBY, tw: { dur: 2.3, delay: 0.8 } },
  { key: 'cookie', x: 206.189, y: 113.909, w: 62.95, h: 97.201, move: { dx: -15, hop: 2.5, n: 2 } },
  { key: 'zoe', x: 342.018, y: 112.35, w: 104.311, h: 99.781, move: { dx: -18, hop: 6, n: 4 } },
  { key: 'elmo', x: 436.148, y: 75.81, w: 147.39, h: 136.21, move: { dx: -20, hop: 7, n: 3 }, mScale: 0.88 },
  { key: 'tango', x: 280.499, y: 141.0, w: 64.039, h: 73.459, move: { dx: -16, hop: 4, n: 5 } },
  { key: 'fgfront', file: 's3-fgfront.webp', x: -128.49, y: 199.609, w: 702.18, h: 114.391, f: 1.25 }, // drawn past the left edge of the scene (-128), the parallax slides it to the right and its left end must never show,
  { key: 'butterfly', x: 91.189, y: 224.15, w: 38.87, h: 36.36, f: 1.25, fly: true }, // floats a little on its own (no wing flap, squeezing the flat picture looked like a fake 3D turn)
];

// the wide street (street3.svg, 744 x 314: 103 units more on the right) for wide screens of the pages that ask for it (`wide` prop): the camera starts at the far right and has about three times more street to walk
// to the left. Only the sky, the far city, the street and the back foreground are wider; every other layer is the same art at the same place. On a phone the normal street is used.
const WIDE = {
  scene: { w: 744, h: 314 }, cxStart: 600,
  over: {
    sky: { file: 's4-sky.webp', w: 744 }, far: { file: 's4-far.webp', w: 744 }, street: { file: 's4-street.webp', w: 744 }, fgback: { file: 's4-fgback.webp', w: 595.851 },
  },
};
const LAYERS_WIDE = LAYERS.map((l) => (WIDE.over[l.key] ? { ...l, ...WIDE.over[l.key] } : l));
const src = (l) => `${BASE}${l.file || `s2-${l.key}.webp`}`;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }; // smoothstep: 0 below a, 1 above b
// The sparkles of the flash: the same four point stars and colors as the edition spell (EditionMagic.jsx). Each one twinkles in and out over its own slice of the flash progress u.
const rnd = (i, n) => { const x = Math.sin((i + 1) * 37.7 + n * 11.3) * 10000; return x - Math.floor(x); };
const DUST = ['#ffc928', '#ff7fb8', '#b98cff', '#5cc8ff', '#ffe27a', '#ff9cc9'];
const SPARKS = Array.from({ length: 30 }, (_, i) => ({ x: Math.round(rnd(i, 9) * 100), y: Math.round(rnd(i, 10) * 100), s: 18 + Math.round(rnd(i, 11) * 32), c: DUST[i % DUST.length], from: 0.02 + rnd(i, 12) * 0.5, len: 0.3 + rnd(i, 13) * 0.25 }));
const hop = (amp, n, p) => -amp * Math.abs(Math.sin(Math.PI * n * p)); // n whole hops, back on the ground at p = 1


// the content on the plain wall of the inside picture (left on wide screens, over the top of the picture on a phone). Words of the owner's brief (2026-11-19), invented, pending owner review.
// No character speaks here and the logo sits alone above the words (Sesame Workshop guidelines: the logo never goes next to a character line that sounds like an endorsement).
const goTop = (e) => { e.preventDefault(); (document.getElementById('top') || document.body).scrollIntoView({ behavior: 'smooth' }); };
const Copy = ({ innerRef, still, c }) => (
  <div ref={innerRef} className={`ss-street__copy${still ? ' is-still' : ''}`}>
    <img className="ss-street__logo" src={LOGO} alt="Sesame Street" draggable="false" />
    <h2 className="ss-street__title">{c.title}<span className="ss-street__hl">{c.hl}</span></h2>
    <p className="ss-street__desc">{c.desc}</p>
    <p className="ss-street__text">{c.text}</p>
    <a className="ss-street__cta" href="#top" onClick={goTop}>{c.cta}</a>
  </div>
);

// `copy`: the words on the wall { title, hl, desc, text, cta }; `pictures`: { inside, insideM, alt } the wide and the tall picture of the inside and the alt text. Both come from the page.
export default function StreetScroll({ copy: c, pictures, wide: wideProp = false }) {
  const [wide, setWide] = useState(() => wideProp && !isPhone()); // the wide street is for wide screens only
  useEffect(() => {
    if (!wideProp) return undefined;
    const mq = window.matchMedia('(max-width: 749px)');
    const on = () => setWide(!mq.matches);
    on(); mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [wideProp]);
  const LY = wide ? LAYERS_WIDE : LAYERS; const SC = wide ? WIDE.scene : SCENE; const CXS = wide ? WIDE.cxStart : CX_START;
  const INSIDE_P = { src: pictures.inside };
  const INSIDE_PM = { src: pictures.insideM };
  const insideAlt = pictures.alt;
  const section = useRef(null);
  const stage = useRef(null);
  const inside = useRef(null);
  const hint = useRef(null);
  const copy = useRef(null);
  const glowEl = useRef(null);
  const sparkEls = useRef([]);
  const layerEls = useRef({});
  const [still, setStill] = useState(false); // prefers-reduced-motion: the scene stays still and the inside picture sits below it

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setStill(mq.matches);
    on(); mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  // the Elmo mascot and the Tango that runs by (fixed at the bottom of the page) are hidden while this section is on screen: the scene already has its own characters
  useEffect(() => () => document.body.classList.remove('ss-in-street'), []); // the class is set by the scroll loop below

  // warm the pictures (decoded) before the shopper gets here, so the scene never pops in while scrolling
  useEffect(() => {
    LY.forEach((l) => { const im = new Image(); im.src = src(l); if (im.decode) im.decode().catch(() => {}); });
    const inner = new Image(); inner.src = (isPhone() ? INSIDE_PM : INSIDE_P).src; if (inner.decode) inner.decode().catch(() => {});
  }, [LY]);

  useEffect(() => {
    const sec = section.current; const st = stage.current;
    if (!sec || !st) return undefined;
    let raf = 0; let vw = 0; let vh = 0;

    const draw = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      document.body.classList.toggle('ss-in-street', r.top < vh && r.bottom > 0);
      const runway = Math.max(1, r.height - vh);
      const P = still ? 0 : clamp(-r.top / runway, 0, 1);
      const A_END = vw < 750 ? A_END_M : A_END_D; const TB_END = vw < 750 ? TB_END_M : TB_END_D;
      const pa = clamp(P / A_END, 0, 1); // pan progress
      const u = clamp((P - A_END) / (TB_END - A_END), 0, 1); // flash progress

      // the camera: "cover" zoom at rest (the scene fills the screen in both directions). It pans and then it stays: there is no zoom (Sesame team ruling), the flash does the change of scene
      const z0 = Math.max(vw / SC.w, vh / SC.h);
      const z = z0;
      const halfW = vw / (2 * z); const halfH = vh / (2 * z);
      const half0 = halfW;
      const cx = clamp(lerp(CXS, CX_PAN_END, pa), half0, SC.w - half0); // pan at the rest zoom
      const cyStart = vh / (2 * z0); // on a screen wider than the scene the picture is cropped top and bottom: keep the TOP (more sky, the top of the building, Abby lower on the screen) and crop the bottom instead. On a tall phone this is the middle, the whole scene
      const cy = clamp(cyStart, halfH, SC.h - halfH);
      const cxStart = clamp(CXS, half0, SC.w - half0);
      const shift = cxStart - cx; // how far the camera has moved to the left: parallax layers use it
      const tx = vw / 2 - cx * z; const ty = vh / 2 - cy * z;

      // the layers: depth (f) and the little motions of the characters
      LY.forEach((l) => {
        const el = layerEls.current[l.key]; if (!el) return;
        let dx = 0; let dy = 0;
        if (l.f && l.f !== 1) dx = (l.f - 1) * shift;
        if (l.move) {
          const m = l.move;
          dx = m.dx * pa + (m.sway ? m.sway * Math.sin(Math.PI * 3 * pa) : 0);
          dy = m.float ? -m.float * Math.sin(Math.PI * pa) : m.hop ? hop(m.hop, m.n, pa) : 0;
        }
        const k = l.mScale && vw < 750 ? l.mScale : 1; // on a phone only a slice of the street shows: Elmo is a little smaller (anchored at his feet) so that his hand is not cut at the start
        const pw0 = l.w * z; const ph0 = l.h * z; const pw = pw0 * k; const ph = ph0 * k;
        const px = tx + (l.x + dx) * z + (pw0 - pw) / 2; const py = ty + (l.y + dy) * z + (ph0 - ph);
        const seen = px < vw + 40 && px + pw > -40 && py < vh + 40 && py + ph > -40; // off screen layers are not drawn
        el.style.visibility = seen ? 'visible' : 'hidden';
        if (!seen) return;
        el.style.width = `${pw}px`; el.style.height = `${ph}px`;
        el.style.transform = `translate(${px}px, ${py}px)`;
      });

      // the flash: a glow of fairy light over the whole screen (white in the middle, lilac and pink at the edges, like the edition spell) with sparkles twinkling over it. It rises, the picture of the
      // inside is put under it while the screen is all light, and it fades away (no zoom, no window, no focal point on the scene)
      const flash = u < 0.5 ? smooth(0.08, 0.5, u) : 1 - smooth(0.55, 0.95, u);
      if (glowEl.current) { glowEl.current.style.opacity = String(flash); glowEl.current.style.transform = `scale(${0.55 + 0.45 * flash})`; }
      sparkEls.current.forEach((el, i) => {
        if (!el) return;
        const sp = SPARKS[i]; const k = Math.sin(Math.PI * clamp((u - sp.from) / sp.len, 0, 1)); // 0, up to 1, back to 0
        el.style.opacity = String(k); el.style.transform = `scale(${k}) rotate(${k * 90}deg)`;
      });
      const ins = inside.current;
      if (ins) ins.style.opacity = u >= 0.5 ? '1' : '0';
      if (copy.current) { // the text on the plain wall of the picture comes in once the flash is gone
        const o = clamp((P - TB_END) / 0.06, 0, 1); const c = copy.current; // after the flash
        c.style.opacity = String(o); c.style.visibility = o > 0 ? 'visible' : 'hidden'; c.style.pointerEvents = o > 0.6 ? 'auto' : 'none'; c.style.setProperty('--ty', `${(1 - o) * 18}px`);
      }
      if (hint.current) hint.current.style.opacity = String(clamp(1 - u / 0.3, 0, 1)); // on all through the street, gone when the flash starts
    };
    const schedule = () => { if (!raf) raf = window.requestAnimationFrame(draw); };
    const measure = () => { vw = st.clientWidth; vh = st.clientHeight; draw(); }; // drawn at once (not on the next frame), so the first paint is never an empty stage

    measure();
    const ro = new ResizeObserver(measure); ro.observe(st);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { ro.disconnect(); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); if (raf) window.cancelAnimationFrame(raf); };
  }, [still, LY]);

  return (
    <section ref={section} className={`ss-street${still ? ' is-still' : ''}`} style={still ? undefined : { '--ss-street-runway': RUNWAY, '--ss-street-runway-m': RUNWAY_M }} aria-label="A Sesame Street scene. Keep scrolling to see the Sesame Street bottles.">
      {/* the flat wave of the Sesame pages where the buy box (white) meets the scene, instead of a straight line. It belongs to the top of the runway, so it scrolls away once the stage sticks */}
      {still ? null : <div className="ss-street__wave" aria-hidden="true"><ModernWave position="bottom" color="#ffffff" containerBackground="transparent" /></div>}
      <div ref={stage} className="ss-street__stage">
        {LY.map((l) => (
          <div key={l.key} ref={(el) => { layerEls.current[l.key] = el; }} className={`ss-street__layer${l.tw ? ` ss-street__tw${l.tw.spin ? ' is-star' : ''}` : ''}${l.cloud ? ' ss-street__cloud' : ''}`} style={{ visibility: 'hidden', ...(l.tw ? { '--tw-dur': `${l.tw.dur}s`, '--tw-delay': `${l.tw.delay}s` } : {}), ...(l.cloud ? { '--cl-amp': `${l.cloud.amp}%`, '--cl-dur': `${l.cloud.dur}s`, '--cl-delay': `${l.cloud.delay}s` } : {}) }}>
            {l.fly ? <span className="ss-street__fly"><img src={src(l)} alt="" draggable="false" decoding="async" /></span> : <img src={src(l)} alt="" draggable="false" decoding="async" />}
          </div>
        ))}
        {still ? null : (
          <div ref={inside} className="ss-street__inside">
            <picture><source media="(max-width: 749px), (orientation: portrait)" srcSet={INSIDE_PM.src} /><img src={INSIDE_P.src} alt="" draggable="false" decoding="async" /></picture>
          </div>
        )}
        {still ? null : (
          <div className="ss-street__flash" aria-hidden="true">
            <div ref={glowEl} className="ss-street__glow" />
            {SPARKS.map((sp, i) => <i key={i} ref={(el) => { sparkEls.current[i] = el; }} className="ss-street__spark" style={{ left: `${sp.x}%`, top: `${sp.y}%`, '--s': `${sp.s}px`, background: sp.c }} />)}
          </div>
        )}
        {still ? null : <Copy innerRef={copy} c={c} />}
        {still ? null : <div ref={hint} className="ss-street__hint" aria-hidden="true">Scroll<span aria-hidden="true">↓</span></div>}
      </div>
      {still ? <div className="ss-street__still-wrap"><picture><source media="(max-width: 749px), (orientation: portrait)" srcSet={INSIDE_PM.src} /><img className="ss-street__still" src={INSIDE_P.src} alt={insideAlt} draggable="false" /></picture><Copy still c={c} /></div> : null}
    </section>
  );
}
