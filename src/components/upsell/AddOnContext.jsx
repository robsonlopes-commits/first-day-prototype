import { createContext, useCallback, useContext, useState } from 'react';
import { useCart } from '../../layout/CartContext.jsx';
import { getProduct } from '../../data/products.js';
import { UPSELL_BY_HANDLE } from '../../data/upsellDialog.js';
import UpsellDialog from './UpsellDialog.jsx';

// Wraps a PDP of the prototype that has the production add-on (upsell) dialog: the buy box asks `request({ handle, monthly, commit })`; if that PDP has a dialog, it opens and `commit` runs when
// the shopper answers (commit adds the product of the PDP; with keepCartClosed the dialog adds its own cards first and opens the cart itself). Without a dialog for the handle (the
// Toddlers' Starter Pack, or any exploration page that is not wrapped) request returns false and the buy box adds to the cart as before.
const Ctx = createContext(null);
export const useAddOn = () => useContext(Ctx);

export function AddOnProvider({ children }) {
  const cart = useCart();
  const [pending, setPending] = useState(null);
  const request = useCallback(({ handle, monthly, commit }) => {
    const config = UPSELL_BY_HANDLE[handle];
    if (!config) return false;
    setPending({ config, monthly, commit });
    return true;
  }, []);
  const close = useCallback(() => setPending(null), []);
  const decline = () => { const p = pending; setPending(null); p.commit(); };
  const add = (selections) => {
    const p = pending;
    setPending(null);
    if (!selections.length) { p.commit(); return; }
    p.commit({ keepCartClosed: true });
    selections.forEach(({ item, qty }) => {
      const prod = getProduct(item.handle);
      const key = `${item.handle}:${p.monthly ? 'sub' : 'otp'}`;
      cart.addLine({ handle: item.handle, title: prod ? prod.title : item.title, image: item.image, price: item.was }, p.monthly, { key, price: item.now, compare: item.was });
      if (qty > 1) cart.changeQty(key, qty - 1);
    });
    cart.openCart();
  };
  return (
    <Ctx.Provider value={{ request }}>
      {children}
      {pending && <UpsellDialog key={pending.config.mode} config={pending.config} onAdd={add} onDecline={decline} onClose={close} />}
    </Ctx.Provider>
  );
}
