import StickerStudio from './StickerStudio.jsx';
import StickerOfferB from './StickerOfferB.jsx';
import { version, useStore } from './stickerSheetStore.js';

// The slot in the buy box: picks version A or B (the A/B switch changes the store; the PDP around it never re-renders).
export default function StickerSlot() {
  const v = useStore(version);
  return v === 'b' ? <StickerOfferB /> : <StickerStudio />;
}
