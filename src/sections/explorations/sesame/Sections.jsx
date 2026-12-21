import { useEffect, useRef, useState } from 'react';
import { Char, Sparkles, LOGO, PR } from './ss.jsx';
import { ESSENTIAL_EIGHT_ICONS } from '../../essentialEightIcons.js';
import ModernWave from '../../../components/ModernWave.jsx';

export const celebrate = () => window.dispatchEvent(new CustomEvent('ss:celebrate'));
export const duckRain = () => window.dispatchEvent(new CustomEvent('ss:ducks'));

/* ---------- the strip above the title of the buy box: the Sesame Street sign (tap it for a surprise) ---------- */
// `limited`: the title reads "Limited Edition" (the logo next to it already says Sesame Street)
// `fun`: a playful line that REPLACES the title (used where the picture already says "Limited Edition"): it is the whole message of the card, bold, with a blue "Tap Me!" pill (a rubber duckie that bobs) on the right.
// The surprise is the rubber duckies rain (see Fx.jsx).
// `wiggle`: the sign gives a small wiggle now and then, so it looks tappable.
export function SignBadge({ limited = false, fun = '', wiggle = false }) {
  const label = fun ? `Sesame Street. ${fun}` : `${limited ? 'Limited edition, ' : ''}Sesame Street edition. Tap for a surprise.`;
  const button = (
    <button type="button" className={`ss-sign${wiggle ? ' ss-sign--wiggle' : ''}${fun ? ' ss-sign--fun' : ''}`} onClick={duckRain} aria-label={label}>
      <img src={LOGO} alt="" draggable="false" />
      {fun
        ? <><span><b>{fun}</b></span><i className="ss-sign__go" aria-hidden="true"><img src={PR('duck-front')} alt="" draggable="false" /><em>Tap Me!</em></i></>
        : <span><b>{limited ? 'Limited Edition' : 'Sesame Street Edition'}</b><small>Tap the sign for a surprise</small></span>}
    </button>
  );
  // the playful card sizes its "Tap Me!" pill by the width of the card (container query), so it sits in the wrapper
  return fun ? <div className="ss-sign-wrap">{button}</div> : button;
}

/* ---------- Real Wholesome (the 8 icons of the live page, as 8 friends) ---------- */
const WHOLESOME = [
  ['real_results', 'rosita', 'Real Wholesome<sup>®</sup>. <br> Real results you can feel.', 4],
  ['no_fillers', 'elmo-jump', 'No fillers, fake sugars or fad ingredients with wild claims.', 2],
  ['eco_friendly', 'abby', 'Refillable packaging for a healthier planet', 3],
  ['clinically_tested', 'grover-3', 'Research-backed & clinically proven.', 0],
  ['non_gmo', 'zoe-1', 'Vegan. Cruelty Free. Non GMO. Free of allergens, artificial colors & flavors.', 1],
  ['tested_and_loved', 'cookie-cross', 'Tested & loved by picky kids (and adults)', 4],
  ['quality_and_safety', 'bigbird', 'Meticulously sourced for highest quality & safety.', 2],
  ['potency_and_purity', 'count-2', 'Repeatedly tested for potency & purity.', 1],
];
// the original icon of each item (the live icons of the Real Wholesome section) stays, so the grid is easy to scan, and a character joins it; order of the live page
// the live icons sit in a wide viewBox with empty sides: scale them by the HEIGHT of the viewBox so the glyph is about 54px, centered in a 54px box
const iconSvg = (key) => {
  const svg = ESSENTIAL_EIGHT_ICONS[`${key}_variant_two`] || '';
  const m = svg.match(/viewBox="([\d.\-\s]+)"/);
  if (!m) return svg;
  const [, , vw, vh] = m[1].trim().split(/\s+/).map(Number);
  return svg.replace(/ width="\d+"/, '').replace(/ height="\d+"/, '').replace('<svg', `<svg width="${Math.round((60 * vw) / vh)}" height="60"`);
};
// `first`: the section is the first one under the buy box (nothing above it to tuck under), so it keeps its own top padding
// `friends={false}`: no character under the claims (the guidelines say a character may not promote benefits: the icon and the live claim stand alone)
export function Wholesome({ first = false, friends = true }) {
  return (
    <section className={`ss-wholesome${first ? ' ss-wholesome--first' : ''}${friends ? '' : ' ss-wholesome--plain'}`} id="shopify-section-ss-wholesome">
      <div className="ss-wholesome__inner">
        <h2 className="ss-h2">Real Wholesome<sup>®</sup></h2>
        <ul className="ss-wholesome__grid">
          {WHOLESOME.map(([icon, ch, text, tone]) => (
            <li key={icon} className={`ss-wholesome__card ss-tone-${tone}`}>
              <span className="ss-wholesome__icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: friends ? iconSvg(icon) : (ESSENTIAL_EIGHT_ICONS[`${icon}_variant_two`] || '') }} />
              {friends && <span className="ss-wholesome__pic"><Char n={ch} pop="pop" /></span>}
              <p dangerouslySetInnerHTML={{ __html: text }} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- the Count counts the numbers of the page ---------- */
// four numbers that mean something on their own (every one is on the live page): the three strains named, 2 gummies a day, only 2g of sugar, 1,000,000+ parents
const STATS = [
  { n: 3, label: 'Powerful strains: pre, pro & postbiotic' },
  { n: 2, label: 'Gummies a day' },
  { n: 2, suffix: 'g', tag: 'Only', label: 'Of sugar' },
  { n: 1000000, suffix: '+', label: 'Parents on the mission', fmt: true },
];
// the numbers are static (the counting animation was removed: it looked odd); the cards just rise in one after the other when the section scrolls into view
function CountUp({ to, fmt }) {
  return <>{fmt ? to.toLocaleString('en-US') : to}</>;
}
// `friends={false}`: the numbers are First Day's, so the Count does not stand next to them (a character may not promote a product's benefits)
export function CountSection({ bg, stats = STATS, title = 'The Count Counts It', sub = 'Some numbers are worth counting. Ah ah ah!', friends = true }) {
  const ref = useRef(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className={`ss-count-wrap${run ? ' is-in' : ''}${friends ? '' : ' ss-count-wrap--plain'}`} id="shopify-section-ss-count" ref={ref} style={bg ? { background: bg } : undefined}>
      <div className="ss-count">
        <div className="ss-count__inner">
          {friends && <Char n="count-1" className="ss-count__count" pop="left" />}
          <div className="ss-count__main">
            <h2 className="ss-h2">{title}</h2>
            <p className="ss-count__sub">{sub}</p>
            <ul className="ss-count__grid">
              {stats.map((s, i) => (
                <li key={s.label} style={{ '--i': i }}>
                  <small className={`ss-count__tag${s.tag ? '' : ' is-empty'}`}>{s.tag || '\u00a0'}</small>
                  <b className="ss-count__num"><CountUp to={s.n} fmt={s.fmt} />{s.suffix}</b>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
          {friends && <Char n="count-2" className="ss-count__count ss-count__count--r" pop="right" />}
        </div>
      </div>
    </section>
  );
}

/* ---------- Meet the gang ---------- */
const GANG = [
  ['elmo-wave', 'Elmo'],
  ['bigbird', 'Big Bird'],
  ['grover-3', 'Grover'],
  ['abby', 'Abby'],
  ['count-1', 'The Count'],
  ['cookie-eat', 'Cookie Monster'],
];
// Scale of the friends: the exact proportions of the reference art made by Elisa (meet-the-gang-elisa.svg, 2026-12-21). Heights are the size of each character box in that file (2000 x 811 canvas),
// Big Bird is the unit. Between two boxes the gap is 83.55 (0.167 of Big Bird) and the boxes share a baseline, except Cookie Monster, whose box hangs 40 below it (his art has empty space under the feet),
// so DY is how far a friend is moved down, as a fraction of Big Bird. This replaces the earlier scale by pupil size: the reference art is the rule now.
const REF_H = { 'elmo-wave': 225.54, bigbird: 499.41, 'grover-3': 298.93, abby: 200.48, 'count-1': 309.67, 'cookie-eat': 334.82 };
const REF_DY = { 'cookie-eat': 40 };
const SCALE = Object.fromEntries(Object.entries(REF_H).map(([k, v]) => [k, v / REF_H.bigbird]));
const DY = Object.fromEntries(Object.entries(REF_DY).map(([k, v]) => [k, v / REF_H.bigbird]));
// `scaled`: use the scale above. The friends are NOT interactive (Sesame team, 2026-12-21): no "tap a friend", no word bubbles, no hover. Each one is just a picture and a name.
// On phones the row scrolls sideways by touch; with a mouse it can be dragged.
export function MeetTheGang({ waveFrom = '#f2fbff', gang = GANG, title = 'Meet The Gang', scaled = false }) {
  const rowRef = useRef(null);
  const drag = useRef(null);
  const onDown = (e) => {
    const el = rowRef.current;
    if (e.pointerType !== 'mouse' || e.button !== 0 || !el || el.scrollWidth <= el.clientWidth) return;
    drag.current = { x: e.clientX, left: el.scrollLeft, id: e.pointerId };
  };
  const onMove = (e) => {
    const d = drag.current; const el = rowRef.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) < 6 && !el.classList.contains('is-dragging')) return;
    if (!el.classList.contains('is-dragging')) { el.classList.add('is-dragging'); el.setPointerCapture?.(d.id); }
    el.scrollLeft = d.left - dx;
  };
  const onUp = () => { rowRef.current?.classList.remove('is-dragging'); drag.current = null; };
  return (
    <section className={`ss-gang${scaled ? ' ss-gang--scaled' : ''}`} id="shopify-section-ss-gang">
      <ModernWave position="top" color="#bfe6ff" containerBackground={waveFrom} />
      <div className="ss-gang__inner">
        <h2 className="ss-h2">{title}</h2>
        <div className="ss-gang__street">
          <Char n="lamp-post" prop className="ss-gang__lamp" />
          <ul className="ss-gang__row" ref={rowRef} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
            {gang.map(([ch, name]) => (
              <li key={name} style={scaled ? { '--s': SCALE[ch] || 0.5, '--dy': DY[ch] || 0 } : undefined}>
                <Char n={ch} alt={name} />
                <span className="ss-gang__name">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export const PR_FOR = PR;
