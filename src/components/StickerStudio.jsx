import { useState } from 'react';
import './StickerStudio.css';
import StickerStage from './StickerStage.jsx';
import StickerCheckbox from './StickerCheckbox.jsx';
import { sheetOn } from './stickerSheetStore.js';

// VERSION A (/explorations/stickers): "Decorate Your Bottle". The sticker sheet is sold as a $1 add-on checkbox in the buy box (one sheet per order, not per bottle).
// The checkbox sits right under the title and the shopper plays with the stickers on a bottle below it (see StickerStage). The first sticker makes the checkbox wink.
export default function StickerStudio() {
  const [nudge, setNudge] = useState(0);
  return (
    <div className="st-studio st-studio--a" data-component="sticker-studio">
      <h2 className="PBFCM-PDP-frequency-selector__title st-studio__title">Decorate Your Bottle</h2>
      <StickerCheckbox nudge={nudge} />
      <StickerStage onFirst={() => { if (!sheetOn.get()) setNudge((n) => n + 1); }} />
    </div>
  );
}
