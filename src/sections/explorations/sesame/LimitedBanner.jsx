import { useEffect, useRef, useState } from 'react';
import { LOGO } from './ss.jsx';
import '../../../styles/ui-kit.css';
import '../../../styles/theme/fd-button.css';
import LimitedModal from './LimitedModal.jsx';
import './limitedBanner.css';

// EXPLORATION Sesame Street (the Home): the banner of the Limited Edition. Same place and same frame as the coupon banner of the Home (rounded box, text on the left, a button on the right),
// but a sky and a lawn instead of the beach, no coupon, only the news: the two Sesame Street toddler bottles. Sesame Workshop rules: the characters say nothing and do not hold or touch a
// bottle, they stand on the lawn at their own scale (Big Bird is taller than Elmo), nobody is flipped, and there is (no legal notice here, the owner removed it). It all moves a little (clouds, a float,
// a hop, a sway, twinkles, the bottles pop in when the banner comes on screen) and everything stops with prefers-reduced-motion.
const A = '/assets/sesame';
const STARS = [
  { n: 'A', x: 15.5, y: 22, s: 20, d: 0 }, { n: 'C', x: 45, y: 14, s: 16, d: 0.9 }, { n: 'B', x: 67, y: 26, s: 22, d: 1.6 }, { n: 'D', x: 91, y: 38, s: 15, d: 0.5 },
];

export default function LimitedBanner() {
  const root = useRef(null);
  const [seen, setSeen] = useState(false); // the banner has come on screen (the bottles and characters pop in): in the state, so React never drops it from the class list
  const [modal, setModal] = useState(false); // the modal with the three products
  const [wow, setWow] = useState(false); // Elmo of the right edge sent the shopper here: the characters wake up for a moment
  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) { setSeen(true); return undefined; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => { // the Sesame Street announcement bar (SesameAnnouncement.jsx) opens the same modal
    const open = () => setModal(true);
    window.addEventListener('ss:open-limited', open);
    return () => window.removeEventListener('ss:open-limited', open);
  }, []);
  useEffect(() => {
    let t = 0;
    const on = () => { setWow(false); window.requestAnimationFrame(() => setWow(true)); window.clearTimeout(t); t = window.setTimeout(() => setWow(false), 2600); };
    window.addEventListener('ss:lim-wow', on);
    return () => { window.removeEventListener('ss:lim-wow', on); window.clearTimeout(t); };
  }, []);
  return (
    <section className={`ss-lim${seen ? ' is-in' : ''}${wow ? ' is-wow' : ''}`} ref={root} aria-label="Sesame Street Limited Edition">
      <div className="ss-lim__container">
        <div className="ss-lim__banner">
          <div className="ss-lim__sky" aria-hidden="true">
            <img className="ss-lim__cloud ss-lim__cloud--1" src={`${A}/park/p-cloud1.webp`} alt="" draggable="false" />
            <img className="ss-lim__cloud ss-lim__cloud--2" src={`${A}/park/p-cloud3.webp`} alt="" draggable="false" />
            <img className="ss-lim__cloud ss-lim__cloud--3" src={`${A}/park/p-cloud5.webp`} alt="" draggable="false" />
            <span className="ss-lim__hill ss-lim__hill--back" />
            <span className="ss-lim__hill ss-lim__hill--front" />
          </div>

          <div className="ss-lim__copy">
            <div className="ss-lim__top">
              <img className="ss-lim__logo" src={LOGO} alt="" aria-hidden="true" draggable="false" />
            </div>
            <h2 className="ss-lim__title"><span className="ss-lim__sr">Sesame Street </span>New <strong>Limited Edition</strong></h2>
            <p className="ss-lim__sub">Now available in the <strong>Toddlers&nbsp;Multi</strong> and <strong>Probiotic</strong>.</p>
          </div>

          <div className="ss-lim__scene" aria-hidden="true">
            {STARS.map((s) => (
              <img key={s.n} className="ss-lim__star" src={`${A}/park/p-spStar${s.n}.webp`} alt="" draggable="false" style={{ left: `${s.x}%`, top: `${s.y}%`, width: `calc(var(--k) * ${s.s}px)`, '--sd': `${s.d}s` }} />
            ))}
            <span className="ss-lim__it ss-lim__it--elmo" style={{ '--d': '0.05s' }}><img src={`${A}/characters/elmo-wave.svg`} alt="" draggable="false" /></span>
            <span className="ss-lim__it ss-lim__it--probiotic" style={{ '--d': '0.2s', '--fd': '-1.2s' }}><img src={`${A}/bottle-sesame-toddlers-probiotic.png`} alt="" draggable="false" /></span>
            <span className="ss-lim__it ss-lim__it--multi" style={{ '--d': '0.32s', '--fd': '-2.6s' }}><img src={`${A}/bottle-sesame-toddlers-multi.png`} alt="" draggable="false" /></span>
            <span className="ss-lim__it ss-lim__it--bigbird" style={{ '--d': '0.14s' }}><img src={`${A}/characters/bigbird.svg`} alt="" draggable="false" /></span>
          </div>

          <button type="button" className="ss-lim__cta fd-btn fd-btn--large fd-btn--primary fd-btn-shape--pill" onClick={() => setModal(true)} aria-haspopup="dialog"><span className="fd-btn-text">Shop The Edition</span></button>
        </div>
      </div>
      <LimitedModal open={modal} onClose={() => setModal(false)} />
    </section>
  );
}
