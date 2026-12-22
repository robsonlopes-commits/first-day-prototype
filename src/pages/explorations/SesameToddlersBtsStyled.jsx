import SesameBtsEdition from './SesameBtsEdition.jsx';
import { VIDEO_MULTI } from '../../data/btsVideos.js';
import StreetScroll from '../../sections/explorations/sesame/StreetScroll.jsx';
import { MK } from '../../data/marketingImages.js';

// EXPLORATION (not a production page): the Sesame Street EDITION of /explorations/sesame-toddlers-bts  ("Toddlers' Multi, Behind the Science"). The page starts directly as this edition (no picker). Layout: SesameBtsEdition.jsx. Product: the Toddlers' Multi
// (Elmo on the label). The words of the sections are the live ones of /pages/trmv-behind-the-science-lp; the headings, the video script and the lines below are written for the page:
// invented, pending the owner's review and the Sesame Workshop approval.

// the gallery of the buy box: the live slides (files). 0 = the owner's Sesame bottle on flat #e7f4fe, 5, 7 and 8 are the pictures made for the Multi PDP
const gallery = (c) => c.product.gallery.map(([file, alt], i) => {
  if (i === 0) return [MK.galleryMulti.src, MK.galleryMulti.alt];
  if (i === 5) return ['/assets/custom/ssm-why.jpg', alt];
  if (i === 7) return ['/assets/custom/ssm-nutrition.jpg', alt];
  if (i === 8) return ['/assets/custom/ssm-lifestyle.jpg', alt];
  return [file, alt];
});

// the numbers are on the live page (10 essential vitamins, 21 organic superfoods, 6 symptoms targeted, 2 gummies a day); they are First Day's, no character stands next to them
const STATS = [
  { n: 10, label: 'Essential vitamins' },
  { n: 21, label: 'Organic superfoods' },
  { n: 6, label: 'Symptoms targeted' },
  { n: 2, label: 'Gummies a day' },
];
// Sesame Workshop guidelines: a character only says his catchphrases or generic phrases true to him, never a word about the product (same lines as the PDPs)
const GANG = [
  ['elmo-wave', 'Elmo'],
  ['bigbird', 'Big Bird'],
  ['grover-3', 'Grover'],
  ['abby', 'Abby'],
  ['count-1', 'The Count'],
  ['cookie-eat', 'Cookie Monster'],
];
// the street scene under the buy box, the same as the Toddlers' Multi PDP: no character speaks there, the logo stands alone above the words
const STREET_COPY = {
  title: 'Happy Growers ', hl: 'Start At Home', desc: 'Everyday nutrition for toddlers, in a yummy gummy.',
  text: 'Our toddler multi packs 10 essential vitamins and 21 organic superfoods into two yummy gummies a day to support growth and development,* with no junk and nothing fake. Because every little grower deserves a strong start.',
  cta: 'Start The Adventure',
};
const STREET_PICS = { inside: '/assets/custom/ss-scene-multi.webp', insideM: '/assets/custom/ss-scene-multi-mobile.webp', alt: 'The Toddlers Multi bottle, Sesame Street edition, standing on a wall under a blue sky' };

const CFG = {
  audience: 'trmv',
  vanity: 'Yummy Gummies For Happy Growers And [Supported Growth & Development]',
  headline: "Neighbor, Meet The [Science–Driven Gummy Vitamin] That's Redefining Toddler Nutrition",
  video: VIDEO_MULTI, // the hero video: src/data/btsVideos.js
  gallery,
  acc1: { heading: 'Two Daily Gummies Target Six Symptoms Of Nutrient Deficiencies. Count Them, Neighbor!', image: '/assets/custom/ssb-wheel.png' },
  acc2: { heading: 'Raising The Bar On Toddler Nutrition, One Sunny Day At A Time', image: '/assets/custom/ssb-raising.jpg' },
  timeline: { line1: 'Count Along, Neighbor!', line2: "Here Is What To Expect From The Toddlers' Daily Multi", image: MK.multiTote.src },
  stats: STATS,
  trust: 'Doctors And Real Neighbors Share \n[<strong>Life Changing</strong> <strong>Results</strong>]',
  comparison: 'Same Neighborhood, Different Multis. Why Choose First Day?',
  founder: 'From Our Founder, To Our Neighbors',
  closing: { heading: 'A Happy Growing<br><span>Journey Starts Here</span>', subheading: 'Hello, neighbor!' },
  gang: GANG,
  scene: <StreetScroll wide copy={STREET_COPY} pictures={STREET_PICS} />,
};

export default function SesameToddlersBtsStyled({ editionPicker }) {
  return <SesameBtsEdition cfg={CFG} editionPicker={editionPicker} />;
}
