import { useEffect, useState } from 'react';
import { Char, PALETTE, PR } from './ss.jsx';

// The things that move on the Sesame Street edition (the floating Elmo and the Tango that ran across the page were removed on 2026-12-21, the Sesame team does not allow them): confetti when something is added to the cart,
// a rain of rubber duckies (tap the Sesame Street sign) and the characters that pop in when a section scrolls into view.
const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function useReveal() {
  useEffect(() => {
    const els = () => [...document.querySelectorAll('.ss-reveal:not(.is-in)')];
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.2 });
    els().forEach((el) => io.observe(el));
    const mo = new MutationObserver(() => els().forEach((el) => io.observe(el)));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}

export default function SesameFx() {
  useReveal();
  const [bursts, setBursts] = useState([]);
  const [rain, setRain] = useState(0);

  useEffect(() => {
    const onCelebrate = () => { if (!reduced()) setBursts((b) => [...b, Date.now()]); };
    const onDucks = () => setRain((k) => k + 1);
    window.addEventListener('ss:celebrate', onCelebrate);
    window.addEventListener('ss:ducks', onDucks);
    return () => { window.removeEventListener('ss:celebrate', onCelebrate); window.removeEventListener('ss:ducks', onDucks); };
  }, []);

  useEffect(() => { if (!bursts.length) return undefined; const t = setTimeout(() => setBursts((b) => b.slice(1)), 3200); return () => clearTimeout(t); }, [bursts]);

  return (
    <div className="ss-fx" aria-hidden="false">
      {bursts.map((id) => <Confetti key={id} />)}
      {rain > 0 && <DuckRain key={`r${rain}`} />}
    </div>
  );
}

function Confetti() {
  const pieces = Array.from({ length: 46 }, (_, i) => {
    const r = (n) => { const x = Math.sin((i + 1) * 91.7 + n * 17.31) * 10000; return x - Math.floor(x); };
    return { left: `${Math.round(r(1) * 100)}%`, color: PALETTE[i % PALETTE.length], size: 8 + Math.round(r(2) * 12), dur: (1.6 + r(3) * 1.6).toFixed(2), delay: (r(4) * 0.5).toFixed(2), drift: Math.round(r(5) * 160 - 80), shape: i % 3, rot: Math.round(r(6) * 720) };
  });
  return <div className="ss-confetti" aria-hidden="true">{pieces.map((p, i) => <i key={i} className={`ss-confetti__p ss-confetti__p--${p.shape}`} style={{ left: p.left, background: p.color, width: p.size, height: p.shape === 2 ? p.size * 0.45 : p.size, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, '--drift': `${p.drift}px`, '--rot': `${p.rot}deg` }} />)}</div>;
}

function DuckRain() {
  const [gone, setGone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setGone(true), 5200); return () => clearTimeout(t); }, []);
  if (gone) return null;
  const ducks = Array.from({ length: 12 }, (_, i) => {
    const r = (n) => { const x = Math.sin((i + 1) * 53.3 + n * 9.7) * 10000; return x - Math.floor(x); };
    return { left: `${Math.round(r(1) * 96)}%`, size: 46 + Math.round(r(2) * 46), dur: (2.6 + r(3) * 2).toFixed(2), delay: (r(4) * 1.6).toFixed(2), side: i % 2, sway: Math.round(r(5) * 80 - 40) };
  });
  return <div className="ss-ducks" aria-hidden="true">{ducks.map((d, i) => <img key={i} src={PR(d.side ? 'duck-side' : 'duck-front')} alt="" style={{ left: d.left, width: d.size, animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s`, '--sway': `${d.sway}px` }} />)}</div>;
}
