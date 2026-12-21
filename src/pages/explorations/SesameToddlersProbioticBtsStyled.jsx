import SesameBtsEdition from './SesameBtsEdition.jsx';
import { VIDEO_PROBIOTIC } from '../../data/btsVideos.js';
import ParkScroll from '../../sections/explorations/sesame/ParkScroll.jsx';
import { MK } from '../../data/marketingImages.js';

// EXPLORATION (not a production page): the Sesame Street EDITION of /explorations/sesame-toddlers-probiotic-bts  ("Toddlers' Probiotic, Behind the Science"). The page starts directly as this edition (no picker). Layout: SesameBtsEdition.jsx. Product: the Toddlers' 3-in-1
// Pre+ Post+ Probiotic (Cookie Monster on the label). There is no live Behind the Science page for this product: the words of the sections are the live words of the product page (LANDING.trpb); the headings,
// the video script and the lines below are written for the page: invented, pending the owner's review and the Sesame Workshop approval.

// the gallery of the buy box: the live slides (files), the same as the Toddlers' Probiotic PDP. 0 = the owner's Sesame bottle, 8 and 10 are the pictures made for that page
const gallery = (c) => c.product.gallery.map(([file, alt], i) => {
  if (i === 0) return [MK.galleryProbiotic.src, MK.galleryProbiotic.alt];
  if (i === 8) return ['/assets/custom/ss-why.jpg', alt];
  if (i === 10) return ['/assets/custom/ss-lifestyle.jpg', alt];
  return [file, alt];
});

// the numbers are on the live page of the product (the three strains, 2 gummies a day, only 2g of sugar, 1,000,000+ parents): the default stats of CountSection
const GANG = [
  ['elmo-wave', 'Elmo'],
  ['bigbird', 'Big Bird'],
  ['grover-3', 'Grover'],
  ['abby', 'Abby'],
  ['count-1', 'The Count'],
  ['cookie-eat', 'Cookie Monster'],
];

const CFG = {
  audience: 'trpb',
  vanity: 'Gentle 3\u2060-\u2060In\u2060-\u20601 Tummy Helper For [Softer, Easier\u2060-\u2060To\u2060-\u2060Pass\u00a0Stools]',
  headline: 'Neighbor, Meet The [Gentle 3\u2060-\u2060In\u2060-\u20601 Gummy] For Softer, Easier\u2060-\u2060To\u2060-\u2060Pass\u00a0Stools',
  video: VIDEO_PROBIOTIC, // the hero video: src/data/btsVideos.js
  gallery,
  acc1: { heading: 'One, Two, Three Gut Helpers In One Yummy Daily Gummy', image: MK.probioticDuffel.src },
  acc2: { heading: 'Raising The Bar On Toddler Gut Health, One Sunny Day At A Time', image: MK.probioticPicnic.src },
  timeline: null, // the live product page has no time based result, so there is no "what to expect" section
  stats: undefined, // the default numbers of CountSection (the live ones of this product)
  trust: 'Doctors And Real Neighbors Share \n[<strong>Life Changing</strong> <strong>Results</strong>]',
  comparison: 'Same Neighborhood, Different Probiotics. Why Choose First Day?',
  founder: 'From Our Founder, To Our Neighbors',
  closing: { heading: 'A Happy Tummy<br><span>Journey Starts Here</span>', subheading: 'Hello, neighbor!' },
  gang: GANG,
  scene: <ParkScroll />,
};

export default function SesameToddlersProbioticBtsStyled({ editionPicker }) {
  return <SesameBtsEdition cfg={CFG} editionPicker={editionPicker} />;
}
