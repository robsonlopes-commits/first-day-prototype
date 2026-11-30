import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MODEL_NOTE } from '../../data/btsVideos.js';
import './btsVideo.css';

// The hero video of a Sesame Street Behind the Science landing: a video file (AI mockup, no audio) that takes the place of the picture of the hero, with a small info button in the corner
// that opens the prompts it was made with. The hero renders one picture slot for desktop and one for phones: the video goes into the one that is visible (never two videos at once).
function PromptModal({ video, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    document.addEventListener('keydown', onKey, true);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey, true); };
  }, [onClose]);
  return createPortal(
    <div className="ss-vm" role="dialog" aria-modal="true" aria-labelledby="ss-vm-title">
      <div className="ss-vm__overlay" onClick={onClose} />
      <div className="ss-vm__panel">
        <div className="ss-vm__head">
          <h2 id="ss-vm-title">How this video was made</h2>
          <button ref={closeRef} type="button" className="ss-vm__x" onClick={onClose} aria-label="Close"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></button>
        </div>
        <div className="ss-vm__body">
          <p className="ss-vm__note">{MODEL_NOTE}</p>
          {video.shots.map((s) => (
            <section key={s.title} className="ss-vm__shot">
              <h3>{s.title}</h3>
              <h4>Image prompt</h4>
              <p>{s.image}</p>
              <h4>Video prompt</h4>
              <p>{s.video}</p>
            </section>
          ))}
        </div>
      </div>
    </div>, document.body);
}

export default function HeroVideo({ video }) {
  const [host, setHost] = useState(null);
  const [open, setOpen] = useState(false);
  useLayoutEffect(() => {
    const find = () => {
      const els = [...document.querySelectorAll('.v1-hero-image-placeholder')];
      setHost(els.find((e) => e.offsetParent !== null) || null);
    };
    find(); const t = window.setTimeout(find, 600);
    window.addEventListener('resize', find);
    return () => { window.clearTimeout(t); window.removeEventListener('resize', find); };
  }, []);
  if (!host) return null;
  return (
    <>
      {createPortal(
        <div className="ss-hv">
          <video className="ss-hv__video" src={video.src} poster={video.poster} autoPlay muted loop playsInline preload="auto" aria-label={`${video.title} (AI mockup, no sound)`} />
          <div className="ss-hv__badges">
            <span className="ss-hv__tag">AI Mockup</span>
            <button type="button" className="ss-hv__info" onClick={() => setOpen(true)} aria-label="How this video was made" aria-haspopup="dialog">
              <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="4.2" r="1.2" fill="currentColor" /><path d="M8 7v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" /></svg>
            </button>
          </div>
        </div>, host)}
      {open && <PromptModal video={video} onClose={() => setOpen(false)} />}
    </>
  );
}
