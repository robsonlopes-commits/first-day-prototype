import { useEffect, useMemo, useRef } from 'react';
import ProductNew from '../ProductNew.jsx';
import StickerSlot from '../../components/StickerSlot.jsx';
import StickerTrust from '../../components/StickerTrust.jsx';
import StickerVersionSwitch from '../../components/StickerVersionSwitch.jsx';
import { sheetOn, addSheetLine, useStore } from '../../components/stickerSheetStore.js';
import { useCart } from '../../layout/CartContext.jsx';
import { STICKERS_PAGE } from '../../data/pdp/stickersKidsMulti.js';

// EXPLORATION: /explorations/stickers
// Duplicate of the Kids Multi PDP (/products/kids-enrichment-vitamin) with a $1 Sticker Sheet add-on, in two versions (the floating A/B switch, or ?v=a / ?v=b):
//   A  the playground in the buy box, under the trust row ("Decorate Your Bottle") and the checkbox under it
//   B  only the checkbox, with a "See How It Looks" link that opens a bottom sheet (short lines, the playground, a big fixed button that adds the sheet for $1)
// The sheet is sold ON THE PAGE and not in the cart, because a cart can hold many bottles and nobody needs a sheet per bottle: one line of $1, added once per order.
// Header and footer stay the real ones (Shell). The page element is created once and the checkbox lives in a store, so toggling it never re-renders the 22 sections of the PDP.
export default function Stickers() {
  const cart = useCart();
  const cartRef = useRef(cart);
  cartRef.current = cart;
  useEffect(() => { sheetOn.set(false); }, []);
  const pdp = useMemo(() => {
    const page = {
      ...STICKERS_PAGE,
      main: {
        ...STICKERS_PAGE.main,
        useSubtotalExtra: () => (useStore(sheetOn) ? 1 : 0), // the $1 sheet shows in the Subtotal as soon as the checkbox is on (a stable hook, called the same way on every render)
        SLOT_AFTER_USP: <><StickerTrust /><StickerSlot /></>, // under the trust row, below Add To Cart and the Subtotal
        onAddToCart: () => { if (sheetOn.get()) addSheetLine(cartRef.current); },
      },
    };
    return <ProductNew page={page} />;
  }, []);
  return (
    <div className="st-page">
      {pdp}
      <StickerVersionSwitch />
    </div>
  );
}
