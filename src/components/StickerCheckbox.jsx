import './StickerStudio.css';
import { stickerImg } from '../lib/assets.js';
import { useCart } from '../layout/CartContext.jsx';
import { sheetOn, useStore, hasSheet, SHEET_KEY } from './stickerSheetStore.js';

// The $1 add-on row (same in both versions). `nudge`: a number that, when it changes, replays the little wink. `onLink`: version B shows a "See How It Looks" link that opens the bottom sheet.
export default function StickerCheckbox({ nudge = 0, onLink }) {
  const on = useStore(sheetOn);
  const cart = useCart();
  const change = (e) => {
    const v = e.target.checked;
    sheetOn.set(v);
    if (!v && hasSheet(cart)) cart.removeLine(SHEET_KEY); // unchecked after the sheet was added from the bottom sheet: it leaves the cart too
  };
  return (
    <label className={`st-add${onLink ? ' st-add--b' : ''}${on ? ' is-on' : ''}`} key={`n${nudge}`} data-nudge={nudge ? 'on' : undefined}>
      <input type="checkbox" className="st-add__input" checked={on} onChange={change} />
      <span className="st-add__box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
      {!onLink && <img className="st-add__sheet" src={stickerImg('sheet', 'png')} alt="" draggable="false" />}
      <span className="st-add__txt">
        <strong>Add To The Order</strong>
        <small>Six fun stickers included</small>
        {onLink && <button type="button" className="st-add__link" onClick={(e) => { e.preventDefault(); onLink(e.currentTarget); }}>See How It Looks</button>}
      </span>
      {onLink ? (
        <span className="st-add__pair">{/* version B: the sheet is bigger, on the right, and the $1 badge is stuck on it like a price tag */}
          <img className="st-add__sheet" src={stickerImg('sheet', 'png')} alt="" draggable="false" />
          <span className="st-add__price">+$1</span>
        </span>
      ) : (
        <span className="st-add__price">+$1</span>
      )}
    </label>
  );
}
