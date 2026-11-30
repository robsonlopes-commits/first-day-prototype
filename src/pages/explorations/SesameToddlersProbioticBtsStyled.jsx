import SesameBtsEdition from './SesameBtsEdition.jsx';
import { VIDEO_PROBIOTIC } from '../../data/btsVideos.js';
import ParkScroll from '../../sections/explorations/sesame/ParkScroll.jsx';
import { OvWhy, OvLifestyle, OvStrains, OvFruity } from '../../sections/explorations/sesame/Stickers.jsx';
import { StHelpers, StBath } from '../../sections/explorations/sesame/StickersBts.jsx';
import { BOTTLE_SQ } from '../../sections/explorations/sesame/ss.jsx';

// EXPLORATION (not a production page): the Sesame Street EDITION of /explorations/sesame-toddlers-probiotic-bts  ("Toddlers' Probiotic, Behind the Science"). The page starts directly as this edition (no picker). Layout: SesameBtsEdition.jsx. Product: the Toddlers' 3-in-1
// Pre+ Post+ Probiotic (Cookie Monster on the label). There is no live Behind the Science page for this product: the words of the sections are the live words of the product page (LANDING.trpb); the headings,
// the video script and the lines below are written for the page: invented, pending the owner's review and the Sesame Workshop approval.

// the gallery of the buy box: the live slides (files), the same as the Toddlers' Probiotic PDP. 0 = the owner's Sesame bottle, 8 and 10 are the pictures made for that page, 5 and 6 get a sticker
const gallery = (c) => c.product.gallery.map(([file, alt], i) => {
  if (i === 0) return [BOTTLE_SQ, 'First Day Toddlers Pre + Post Probiotic, Sesame Street edition, with Cookie Monster on the label.'];
  if (i === 5) return [file, alt, <OvStrains />];
  if (i === 6) return [file, alt, <OvFruity />];
  if (i === 8) return ['/assets/custom/ss-why.jpg', alt, <OvWhy />];
  if (i === 10) return ['/assets/custom/ss-lifestyle.jpg', alt, <OvLifestyle />];
  return [file, alt];
});

// the numbers are on the live page of the product (the three strains, 2 gummies a day, only 2g of sugar, 1,000,000+ parents): the default stats of CountSection
const GANG = [
  ['elmo-wave', 'Elmo', 'Elmo loves hugs and sunny days!'],
  ['bigbird', 'Big Bird', 'Hello, neighbor! Let’s grow big and strong together!'],
  ['grover-3', 'Grover', 'Hello! It is I, Grover! Be brave, be super!'],
  ['abby', 'Abby', 'Wow! Every day is a little bit magical!'],
  ['count-1', 'The Count', 'Count the days! One, two, three! Ah ah ah!'],
  ['cookie-eat', 'Cookie Monster', 'Me love cookies! Om nom nom!'],
];

const CFG = {
  audience: 'trpb',
  vanity: 'Gentle 3\u2060-\u2060In\u2060-\u20601 Tummy Helper For [Softer, Easier\u2060-\u2060To\u2060-\u2060Pass\u00a0Stools]',
  headline: 'Neighbor, Meet The [Gentle 3\u2060-\u2060In\u2060-\u20601 Gummy] For Softer, Easier\u2060-\u2060To\u2060-\u2060Pass\u00a0Stools',
  video: VIDEO_PROBIOTIC, // the hero video (AI mockup) and its prompts: src/data/btsVideos.js
  gallery,
  acc1: { heading: 'One, Two, Three Gut Helpers In One Yummy Daily Gummy', image: '/assets/custom/ss-essentials.jpg', sticker: <StHelpers /> },
  acc2: { heading: 'Raising The Bar On Toddler Gut Health, One Sunny Day At A Time', image: '/assets/custom/ss-bath.jpg', sticker: <StBath /> },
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
