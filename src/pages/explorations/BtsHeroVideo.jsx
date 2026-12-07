import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import './btsVideo.css';

// The hero video of a Sesame Street Behind the Science landing: a muted video file (no audio track) that takes the place of the picture of the hero.
// The hero renders one picture slot for desktop and one for phones: the video goes into the one that is visible (never two videos at once).
export default function HeroVideo({ video }) {
  const [host, setHost] = useState(null);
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
  return createPortal(
    <div className="ss-hv">
      <video className="ss-hv__video" src={video.src} poster={video.poster} autoPlay muted loop playsInline preload="auto" aria-label={`${video.title} (no sound)`} />
    </div>, host);
}
