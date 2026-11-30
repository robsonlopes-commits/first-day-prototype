import { shopImg } from '../lib/assets.js';

// The "upsell dialog" that production opens when a shopper clicks Add To Cart on a PDP, before the cart (section upsell-dialog, element <upsell-dialog>).
// Read from firstday.com on 2026-11-24: the cards of each PDP are the ones its page feeds to the dialog (the .PBFCM-upsell-data inputs), the words and prices are the live ones
// (30% off the list price). Two looks exist on the live site: "classic" (dark header "More Health Benefits, More Savings", a close button, optional audience tabs) and "routine" (the Kids'
// Multivitamin PDP: a white header, the "Black Friday Special" stack and the family tabs). The Toddlers' Starter Pack PDP has no cards, so it opens the cart directly.
const cents = (n) => Math.round(n * 100);
const item = (id, handle, title, desc, file, was, now, demo) => ({ id, handle, title, desc, image: shopImg(file), was: cents(was), now: cents(now), demo });

// the cards of the classic dialog (demo = the audience tab it belongs to: kids, toddler, teens, womens, mens)
const C = {
  kidsBrain: item('kids-brain', 'kids-daily-focus', "Kids' Daily Focus Brain Support", 'Support for focus, learning, and behavior.', 'kids-brain.png', 49, 34.3, 'kids'),
  kidsMulti: item('kids-multi', 'kids-enrichment-vitamin', 'The "No Junk"™ Kids’ Multi', 'Support for mood, behavior & picky eating.', 'kids-multi.png', 39, 27.3, 'kids'),
  kidsProb: item('kids-prob', 'kids-belly-biotic', "First Day - Kids' 3-in-1 Pre+ Post+ Probiotic", 'To support immunity, digestion, and oral health.', 'kids-prob_4b7651d5-86e6-4eb3-8d96-e6d26e57c0e4.png', 49, 34.3, 'kids'),
  todProb: item('tod-prob', 'toddlers-3-in-1-probiotic', "Toddlers' 3-in-1 Pre+ Post+ Probiotic", 'To support immunity, digestion, and oral health.', 'toddlers-prob.png', 49, 34.3, 'toddler'),
  todMulti: item('tod-multi', 'the-no-junk-toddlers-multivitamin', 'The "No Junk"™ Toddlers\' Multi', 'Helps fill missing nutrients in young children.', 'toddlers-multi.png', 39, 27.3, 'toddler'),
  mensMulti: item('mens-multi', 'mens-provisions-vitamin', 'The "No Junk"™ Men’s Multi', 'Power-packed nutrition for men.', 'men-multi.png', 39, 27.3, 'mens'),
  womensMulti: item('womens-multi', 'womens-supercharge-vitamin', 'The "No Junk"™ Women’s Multi', 'Support for energy, skin & hair health.', 'woman-multi.png', 39, 27.3, 'womens'),
};

// per PDP (the handle of the main product): the look and the cards. Missing handle = no dialog.
export const UPSELL_BY_HANDLE = {
  'kids-enrichment-vitamin': { mode: 'routine', audience: 'kids' },
  'kids-calming-magnesium': { mode: 'classic', audience: 'kids', cards: [C.kidsBrain, C.kidsMulti, C.kidsProb] },
  'the-no-junk-toddlers-multivitamin': { mode: 'classic', audience: 'toddler', cards: [C.todProb, C.mensMulti, C.womensMulti] },
  'toddlers-3-in-1-probiotic': { mode: 'classic', audience: 'toddler', cards: [C.todMulti, C.womensMulti, C.kidsMulti] },
};

// the audience tabs of the classic dialog: shown only when two or more audiences have cards; "mens" and "womens" are one tab, "Parents"
export const DEMO_LABEL = { kids: 'Kids', toddler: 'Toddlers', teens: 'Teens', parents: 'Parents' };
export const DEMO_ORDER = ['toddler', 'kids', 'teens', 'parents'];
export const TAB_OF = (demo) => (demo === 'mens' || demo === 'womens' ? 'parents' : demo);
// the labels the live tabs show for the Toddlers audience in the classic dialog
export const CLASSIC_TAB_LABEL = { toddler: 'Toddler', kids: 'Kids', teens: 'Teens', parents: 'Parents' };

// ---- the routine dialog (Kids' Multivitamin PDP) ----
export const ROUTINE = {
  heading: '🚨 Black Friday Special',
  subtitle: 'Maximize Savings with an extra $25 in gifts 🎁 + free shipping 📦 + 100% satisfaction guarantee.',
  stack: {
    id: 'good-student-stack', best: '🛒 Today\'s Top Seller', title: 'Good Student Stack', sub: 'Multi + Probiotic + Magnesium + Brain + Hydration Gift',
    desc: 'Start the day with their Multi and 3-in-1 Probiotic+ for immunity 🛡️, digestion, and overall growth support 🏃‍♂️. Add Brain Support before school to help them stay focused 🧠, and wind down at night 💤 with Calming Magnesium. Electrolyte Hydration 💧⚡️ is there for practice and game days.',
    images: ['kids-multi.png', 'kids-prob_4b7651d5-86e6-4eb3-8d96-e6d26e57c0e4.png', 'kids-mag.png', 'kids-brain.png'].map(shopImg),
    now: 95.9, was: 137, save: 41.1,
    // what it adds to the cart: the Multi is the product of the PDP, so the stack adds the other three
    items: ['kids-belly-biotic', 'kids-calming-magnesium', 'kids-daily-focus'],
  },
  familyHeading: 'Or Shop For The Family',
  tabs: [['kids', 'Kids'], ['toddler', 'Toddlers'], ['teens', 'Teens'], ['parents', 'Parents']],
  family: [
    ['kids', 'kids-daily-focus', "Kids' Daily Focus Brain Support", 'Support for focus, learning, and behavior.', 'kids-brain.png', 49, 34.3],
    ['kids', 'kids-calming-magnesium', 'Kids’ Nighttime Reset Magnesium', 'Melatonin-free support for relaxation & sleep.', 'kids-mag.png', 39, 27.3],
    ['kids', 'kids-belly-biotic', "First Day - Kids' 3-in-1 Pre+ Post+ Probiotic", 'To support immunity, digestion, and oral health.', 'kids-prob_4b7651d5-86e6-4eb3-8d96-e6d26e57c0e4.png', 49, 34.3],
    ['toddler', 'the-no-junk-toddlers-multivitamin', "Toddlers' Multivitamin", 'Helps fill missing nutrients in young children.', 'toddlers-multi.png', 39, 27.3],
    ['toddler', 'toddlers-3-in-1-probiotic', "Toddlers' Probiotic+", 'To support immunity, digestion, and oral health.', 'toddlers-prob.png', 49, 34.3],
    ['teens', 'teens-kickstart-vitamin', "Teens' Multivitamin", 'Support for motivation, energy & immunity.', 'teens-multi.png', 39, 27.3],
    ['teens', 'teens-daily-focus', "Teens' Brain Support", 'Support for focus, learning, and memory recall.', 'teens-brain.png', 49, 34.3],
    ['teens', 'teens-calming-magnesium', "Teens' Magnesium", 'Melatonin-free support for relaxation & sleep.', 'teens-mag.png', 39, 27.3],
    ['teens', 'teens-gut-sustainer', "Teens' Probiotic+", 'To support immunity, digestion, and skin health.', 'ttb_1_-_Hero_Image_-_Teens_Tribiotics_-_Bottle_result.webp', 49, 34.3],
    ['parents', 'womens-supercharge-vitamin', "Women's Multivitamin", 'Support for energy, skin & hair health.', 'woman-multi.png', 39, 27.3],
    ['parents', 'womens-daily-focus', "Women's Brain Support", 'Helps provide focus and calm mental energy.', 'woman-brain.png', 49, 34.3],
    ['parents', 'womens-calming-magnesium', "Women's Magnesium", 'Melatonin-free support for relaxation & sleep.', 'woman-mag.png', 39, 27.3],
    ['parents', 'womens-good-gut', "Women's Probiotic+", 'To support immunity, digestion, and bloating.', 'woman-prob.png', 49, 34.3],
    ['parents', 'mens-provisions-vitamin', "Men's Multivitamin", 'Power-packed nutrition for men.', 'men-multi.png', 39, 27.3],
    ['parents', 'mens-daily-focus', "Men's Brain Support", 'Bolsters focus, memory and mental clarity.', 'men-brain.png', 49, 34.3],
    ['parents', 'mens-gut-guardian', "Men's Probiotic+", 'To support immunity, digestion, and recovery.', 'men-prob.png', 49, 34.3],
  ].map(([demo, handle, title, desc, file, was, now]) => item(`fam-${handle}`, handle, title, desc, file, was, now, demo)),
};
