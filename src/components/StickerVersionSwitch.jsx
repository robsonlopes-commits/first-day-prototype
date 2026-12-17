import './StickerStudio.css';
import { version, useStore } from './stickerSheetStore.js';

// Prototype only (not part of the design): floating A/B switch. The choice is kept in the address (?v=b) so a version can be shared by link.
export default function StickerVersionSwitch() {
  const v = useStore(version);
  const pick = (n) => {
    version.set(n);
    const u = new URL(window.location.href);
    u.searchParams.set('v', n);
    window.history.replaceState(window.history.state, '', u);
  };
  return (
    <div className="st-ver" role="group" aria-label="Prototype version">
      <span className="st-ver__label">Version</span>
      {['a', 'b'].map((n) => (
        <button key={n} type="button" className="st-ver__btn" aria-pressed={v === n} onClick={() => pick(n)}>{n.toUpperCase()}</button>
      ))}
    </div>
  );
}
