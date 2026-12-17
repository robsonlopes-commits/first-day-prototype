import { useSyncExternalStore } from 'react';
import { stickerImg } from '../lib/assets.js';

// EXPLORATION (/explorations/stickers): tiny shared stores, so the checkbox, the bottom sheet, the page's Add To Cart and the A/B switch agree
// WITHOUT putting any state in the page (a state there would re-render the 22 sections of the PDP on every change).
const make = (initial) => {
  let v = initial;
  const subs = new Set();
  return { get: () => v, set: (n) => { if (n !== v) { v = n; subs.forEach((f) => f()); } }, subscribe: (f) => { subs.add(f); return () => subs.delete(f); } };
};
export const useStore = (s) => useSyncExternalStore(s.subscribe, s.get);

export const sheetOn = make(false); // the checkbox: the sticker sheet rides along with the next Add To Cart
export const version = make(typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('v') === 'b' ? 'b' : 'a'); // 'a' playground in the buy box, 'b' checkbox + bottom sheet

export const SHEET_KEY = 'sticker-sheet';
export const hasSheet = (cart) => cart.lines.some((l) => l.key === SHEET_KEY);
// one sheet per order (not per bottle): a single $1 line, added once
export const addSheetLine = (cart) => {
  if (hasSheet(cart)) return false;
  const image = stickerImg('sheet', 'png');
  cart.addLine({ handle: SHEET_KEY, title: 'Sticker Sheet', image, price: 100 }, false, { key: SHEET_KEY, title: 'Sticker Sheet (6 Stickers)', image, price: 100, compare: 100, delivery: '' });
  return true;
};
