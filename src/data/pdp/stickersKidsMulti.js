import { KIDS_NEW_PAGE } from './defaults.js';

// EXPLORATION: /explorations/stickers
// Starts as a plain duplicate of the Kids Multi PDP (/products/kids-enrichment-vitamin). Override sections here ({ ...KIDS_NEW_PAGE, SECTION: {...} })
// so the live replica stays untouched.
export const STICKERS_PAGE = {
  ...KIDS_NEW_PAGE,
};

// The six First Day sticker sheet cutouts (public/assets/stickers/sticker-<id>.svg and .png, transparent outside the white die cut border; sticker-sheet.* is all six together).
// `w` and `h` are the print size in points (1pt = 1/72 in), so w / h is the aspect ratio. Use them with stickerImg(id) from src/lib/assets.js. `say` is the pun the Sticker Studio shows when it is stuck.
export const STICKERS = [
  { id: 'whale', name: 'Whale', w: 165.7, h: 167.6, say: 'Whale Hello There!' },
  { id: 'diver', name: 'Diver', w: 137.2, h: 126.3, say: 'Dive Right In!' },
  { id: 'octopus', name: 'Octopus', w: 174.1, h: 75.7, say: 'Eight Arms Of Fun!' },
  { id: 'crab', name: 'Crab', w: 114.8, h: 74.9, say: 'Crabsolutely!' },
  { id: 'fish-school', name: 'Fish', w: 115.0, h: 83.3, say: 'School Is In!' },
  { id: 'turtle', name: 'Turtle', w: 170.9, h: 100.1, say: 'Shell Yeah!' },
];
