import SesameBtsEdition from './SesameBtsEdition.jsx';
import { VIDEO_MULTI } from '../../data/btsVideos.js';
import StreetScroll from '../../sections/explorations/sesame/StreetScroll.jsx';
import { OvNutrients, OvDesigned, OvWhyMulti, OvLifestyleMulti, OvNutritionMulti } from '../../sections/explorations/sesame/StickersMulti.jsx';
import { StSymptoms, StRaising, StTimelineCount } from '../../sections/explorations/sesame/StickersBts.jsx';

// EXPLORATION (not a production page): the Sesame Street EDITION of /explorations/sesame-toddlers-bts  ("Toddlers' Multi, Behind the Science"). The page starts directly as this edition (no picker). Layout: SesameBtsEdition.jsx. Product: the Toddlers' Multi
// (Elmo on the label). The words of the sections are the live ones of /pages/trmv-behind-the-science-lp; the headings, the video script and the lines below are written for the page:
// invented, pending the owner's review and the Sesame Workshop approval.

// the gallery of the buy box: the live slides (files). 0 = the owner's Sesame bottle on flat #e7f4fe, 5, 7 and 8 are the pictures made for the Multi PDP, 1 and 2 get a sticker
const gallery = (c) => c.product.gallery.map(([file, alt], i) => {
  if (i === 0) return ['/assets/sesame/bottle-multi-square.jpg', 'First Day Toddlers The Multi, Sesame Street edition, with Elmo on the label.'];
  if (i === 1) return [file, alt, <OvNutrients />];
  if (i === 2) return [file, alt, <OvDesigned />];
  if (i === 5) return ['/assets/custom/ssm-why.jpg', alt, <OvWhyMulti />];
  if (i === 7) return ['/assets/custom/ssm-nutrition.jpg', alt, <OvNutritionMulti />];
  if (i === 8) return ['/assets/custom/ssm-lifestyle.jpg', alt, <OvLifestyleMulti />];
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
  ['elmo-wave', 'Elmo', 'Elmo loves hugs and sunny days!'],
  ['bigbird', 'Big Bird', 'Hello, neighbor! Let’s grow big and strong together!'],
  ['grover-3', 'Grover', 'Hello! It is I, Grover! Be brave, be super!'],
  ['abby', 'Abby', 'Wow! Every day is a little bit magical!'],
  ['count-1', 'The Count', 'Count the days! One, two, three! Ah ah ah!'],
  ['cookie-eat', 'Cookie Monster', 'Me love cookies! Om nom nom!'],
];
// the street scene under the buy box, the same as the Toddlers' Multi PDP: no character speaks there, the logo stands alone above the words
const STREET_COPY = {
  title: 'Happy Growers ', hl: 'Start At Home', desc: 'Everyday nutrition for toddlers, in a yummy gummy.',
  text: 'Our toddler multi packs 10 essential vitamins and 21 organic superfoods into two yummy gummies a day to support growth and development,* with no junk and nothing fake. Because every little grower deserves a strong start.',
  cta: 'Start The Adventure',
};
const STREET_PICS = { inside: '/assets/custom/ssm-house-inside.webp', insideM: '/assets/custom/ssm-house-inside-mobile.webp', alt: 'A family on a sofa at home, the toddler holds the Toddlers Multi bottle' };

const CFG = {
  audience: 'trmv',
  vanity: 'Yummy Gummies For Happy Growers And [Supported Growth & Development]',
  headline: "Neighbor, Meet The [Science–Driven Gummy Vitamin] That's Redefining Toddler Nutrition",
  video: VIDEO_MULTI, // the hero video (AI mockup) and its prompts: src/data/btsVideos.js
  gallery,
  acc1: { heading: 'Two Daily Gummies Target Six Symptoms Of Nutrient Deficiencies. Count Them, Neighbor!', image: '/assets/custom/ssb-wheel.png', sticker: <StSymptoms /> },
  acc2: { heading: 'Raising The Bar On Toddler Nutrition, One Sunny Day At A Time', image: '/assets/custom/ssb-raising.jpg', sticker: <StRaising /> },
  timeline: { line1: 'Count Along, Neighbor!', line2: "Here Is What To Expect From The Toddlers' Daily Multi", image: '/assets/custom/ssm-banner.jpg', sticker: <StTimelineCount /> },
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
