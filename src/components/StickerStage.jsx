import { useEffect, useRef, useState } from 'react';
import './StickerStudio.css';
import { shopImg, stickerImg } from '../lib/assets.js';
import { STICKERS } from '../data/pdp/stickersKidsMulti.js';

// EXPLORATION (/explorations/stickers): the sticker playground, shared by version A (in the buy box) and version B (inside the bottom sheet).
// Drag any sticker from the sheet straight onto the bottle (or tap it and it slaps itself on), drag a stuck one to move it, tap it to spin it, tap its empty place on the sheet to peel it off.
// The stickers keep the real proportion to the bottle (4.72 in tall).
const K = 0.75; // the stage is 75% of the first round (less height)
const STAGE_H = Math.round(300 * K);
const BOTTLE_H = Math.round(264 * K); // the picture; the visible bottle is 87% of it
const PPI = 48.7 * K; // stage pixels per inch
const stickerPx = (s) => (s.w / 72) * PPI; // print width in points to px
// [x from the center, y from the top, rotation] of each sticker when it is tapped on, in the order of STICKERS (each has its own place so six do not pile up)
const SPOTS = [[-44, 104, -10], [46, 102, 9], [4, 262, 3], [48, 172, 10], [-48, 172, -9], [-4, 218, -6]].map(([x, y, r]) => [x * K, y * K, r]);
const rand = (a, b) => a + Math.random() * (b - a);
const MARGIN = 18;

const Star = ({ i }) => (
  <svg className="st-spark" style={{ '--a': `${i * 30 + 8}deg`, '--d': `${70 + (i % 3) * 14}px`, animationDelay: `${(i % 4) * 40}ms` }} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 1c.9 6.2 4.8 10.1 11 11-6.2.9-10.1 4.8-11 11-.9-6.2-4.8-10.1-11-11 6.2-.9 10.1-4.8 11-11z" />
  </svg>
);

export default function StickerStage({ onFirst }) {
  const [pos, setPos] = useState({}); // id -> { x, y, r, n, a, z } (x: px from the stage center, y: px from the top, r: degrees, n+a: replay the animation 'slap' or 'land', z: stacking)
  const [say, setSay] = useState(null);
  const [active, setActive] = useState(null);
  const [hop, setHop] = useState(0);
  const [done, setDone] = useState(0);
  const stage = useRef(null);
  const drag = useRef(null);
  const zTop = useRef(1);
  const timers = useRef([]);
  const live = useRef({});
  const placed = Object.keys(pos).length;
  live.current = { pos, onFirst };
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);
  const later = (fn, ms) => { timers.current.push(window.setTimeout(fn, ms)); };
  const talk = (text) => setSay({ text, k: Date.now() });
  const spot = (i) => { const [x, y, r] = SPOTS[i]; return { x: x + rand(-6, 6) * K, y: y + rand(-6, 6) * K, r: r + rand(-7, 7) }; };

  // what happens every time a sticker lands on the bottle, by tap or by drop
  const landed = (s, wasEmpty, isLast, overBottle = true) => {
    talk(s.say);
    if (overBottle) setHop((h) => h + 1);
    if (wasEmpty) later(() => live.current.onFirst?.(), 450); // the first sticker lets the page react (version A makes the checkbox wink)
    if (isLast) later(() => { setDone((d) => d + 1); talk('Sticker Master!'); }, 380);
  };

  // tap on a sticker of the sheet: it slaps itself on its own spot. Tap on its empty place: it is peeled off. (Keyboard Enter and Space come here too.)
  const tapSheet = (s, i) => {
    if (drag.current?.suppress) return;
    const cur = live.current.pos;
    if (cur[s.id]) { setPos(({ [s.id]: _gone, ...rest }) => rest); return; }
    const count = Object.keys(cur).length;
    setPos((p) => ({ ...p, [s.id]: { ...spot(i), n: 1, a: 'slap', z: ++zTop.current } }));
    landed(s, count === 0, count + 1 === STICKERS.length);
  };

  // dragging with window listeners (mouse, touch and pen): from the sheet (the sticker is created under the pointer) or on the bottle (it moves)
  const begin = (e, s, fromSheet) => {
    if (e.button > 0) return;
    const rect = stage.current.getBoundingClientRect();
    const p = live.current.pos[s.id];
    if (fromSheet && p) return; // already stuck: its place on the sheet is a peel button
    drag.current = { id: s.id, s, fromSheet, sx: e.clientX, sy: e.clientY, ox: p?.x, oy: p?.y, rect, moved: false, touch: e.pointerType === 'touch', count: Object.keys(live.current.pos).length, suppress: false };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };
  const clamp = (x, y, rect) => [Math.max(-rect.width / 2 + MARGIN, Math.min(rect.width / 2 - MARGIN, x)), Math.max(MARGIN, Math.min(STAGE_H - MARGIN, y))];
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < 4) return;
    if (!d.moved) { d.moved = true; setActive(d.id); }
    const [x, y] = d.fromSheet
      ? clamp(e.clientX - (d.rect.left + d.rect.width / 2), e.clientY - d.rect.top - (d.touch ? 26 : 0), d.rect) // under the pointer (a touch drag floats a little above the finger)
      : clamp(d.ox + dx, d.oy + dy, d.rect);
    setPos((all) => ({ ...all, [d.id]: all[d.id] ? { ...all[d.id], x, y } : { x, y, r: rand(-12, 12), n: 0, a: 'land', z: ++zTop.current } }));
  };
  const onUp = () => {
    const d = drag.current;
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    if (!d) return;
    setActive(null);
    if (!d.moved) { // a press without movement: on the sheet it is a tap (the click handler does it), on the bottle it spins the sticker
      drag.current = null;
      if (!d.fromSheet) setPos((all) => (all[d.id] ? { ...all, [d.id]: { ...all[d.id], r: all[d.id].r + 24, n: all[d.id].n + 1, a: 'land' } } : all));
      return;
    }
    d.suppress = true; // the click that follows a drag must not be taken as a tap
    window.setTimeout(() => { if (drag.current === d) drag.current = null; }, 0);
    setPos((all) => {
      const p = all[d.id];
      if (!p) return all;
      return { ...all, [d.id]: { ...p, n: p.n + 1, a: 'land' } };
    });
    if (d.fromSheet) {
      const p = live.current.pos[d.id];
      const over = p ? Math.abs(p.x) < 70 * K + 24 : true; // roughly over the bottle
      landed(d.s, d.count === 0, d.count + 1 === STICKERS.length, over);
    }
  };
  const startOver = () => { setPos({}); talk('All Clean!'); };

  return (
    <div className="st-stage" ref={stage} style={{ height: STAGE_H }}>
      <i className="st-bubble" style={{ left: '12%', animationDelay: '0s' }} /><i className="st-bubble st-bubble--s" style={{ left: '84%', animationDelay: '3s' }} /><i className="st-bubble" style={{ left: '70%', animationDelay: '6s' }} /><i className="st-bubble st-bubble--s" style={{ left: '27%', animationDelay: '1.5s' }} />
      <img key={hop} className={`st-bottle${hop ? ' is-hop' : ''}`} style={{ height: BOTTLE_H, top: Math.round(18 * K) }} src={shopImg('kids-multi.png')} alt="First Day Kids The Multi bottle, ready to decorate" draggable="false" />

      <div className="st-tray" role="group" aria-label="The sticker sheet">
        {[STICKERS.slice(0, 3), STICKERS.slice(3)].map((col, c) => (
          <div key={c} className="st-tray__col">
            {col.map((s, k) => {
              const i = c * 3 + k;
              const used = !!pos[s.id];
              return (
                <button key={s.id} type="button" className={`st-tray__btn${used ? ' is-used' : ''}${!placed ? ' is-hint' : ''}`} style={{ '--i': i }} aria-pressed={used}
                  aria-label={used ? `Peel the ${s.name} sticker off` : `Stick the ${s.name} sticker on the bottle`} onPointerDown={(e) => begin(e, s, true)} onClick={() => tapSheet(s, i)}>
                  <img src={stickerImg(s.id)} alt="" draggable="false" />
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {STICKERS.map((s) => {
        const p = pos[s.id];
        if (!p) return null;
        return (
          <div key={s.id} className={`st-placed${active === s.id ? ' is-drag' : ''}`} style={{ transform: `translate(calc(-50% + ${p.x}px), calc(${p.y}px - 50%))`, zIndex: p.z, width: stickerPx(s) }}
            onPointerDown={(e) => begin(e, s, false)} role="img" aria-label={`${s.name} sticker on the bottle`}>
            <img key={p.n} className={`st-placed__img${p.a === 'slap' ? ' is-slap' : p.n ? ' is-land' : ''}`} style={{ '--r': `${p.r}deg` }} src={stickerImg(s.id)} alt="" draggable="false" />
          </div>
        );
      })}

      {done > 0 && <span key={`sp${done}`} className="st-sparks" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <Star key={i} i={i} />)}</span>}
      <div className="st-say" aria-live="polite">
        {say && <b key={say.k}>{say.text}</b>}
      </div>
      {!say && !placed && <b className="st-hint">Drag To Stick!</b>}
      {placed > 0 && (
        <button type="button" className="st-reset" aria-label="Start over, peel all the stickers off" title="Start over" onClick={startOver}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" /><path d="M3.5 3.8v4.6h4.6" /></svg>
        </button>
      )}
    </div>
  );
}
