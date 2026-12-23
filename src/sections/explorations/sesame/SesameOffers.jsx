import { CARDS } from '../../../layout/SaleDialog.jsx';
import { LOGO } from './ss.jsx';
import './sesameOffers.css';

// EXPLORATION Sesame Street (the Home and the Sale page): the "Limited Time Offers" modal of the announcement bar with ONLY its first card changed (owner, 2026-12-07). The live first card
// (Build Your Bundle) becomes the Sesame Street card; the other three stay the live ones (same as production), but every button sits below the text. The words of the card come from the owner's mock (title, text, button);
// the picture is drawn here with the same pieces as the bar and the Special Edition banner (sky, clouds, a lawn, the 2D logo unaltered, Elmo standing on the lawn, no line of his own).
// The button goes to the Sesame Street copy of the Sale page, where Sesame Street is a category.
const A = '/assets/sesame';

function OfferArt() {
  return (
    <div className="ss-offer-art" aria-hidden="true">
      <img className="ss-offer-art__cloud ss-offer-art__cloud--1" src={`${A}/park/p-cloud1.webp`} alt="" draggable="false" />
      <img className="ss-offer-art__cloud ss-offer-art__cloud--2" src={`${A}/park/p-cloud3.webp`} alt="" draggable="false" />
      <span className="ss-offer-art__hill ss-offer-art__hill--back" />
      <span className="ss-offer-art__hill ss-offer-art__hill--front" />
      <img className="ss-offer-art__logo" src={LOGO} alt="" draggable="false" />
      <p className="ss-offer-art__title">New <strong>Special Edition</strong></p>
      <p className="ss-offer-art__sub">Pick the one you want, or take both in the Starter Pack.</p>
      <img className="ss-offer-art__elmo" src={`${A}/characters/elmo-wave.svg`} alt="" draggable="false" />
    </div>
  );
}

// the title and the line beside it of the owner's mock (2026-12-07), in capitals (sesameOffers.css)
export const SESAME_OFFER_HEADING = 'New Friends, New Savings';
export const SESAME_OFFER_SUBHEADING = 'Firstday.com Exclusives';

export const SESAME_OFFER_CARDS = [
  {
    title: 'Sesame Street X First Day',
    text: 'NEW: Toddlers’ Multivitamins & Probiotic+ Formulated for your growing toddler.', // the owner's words (mock of 2026-12-07)
    art: <OfferArt />,
    className: 'sale-offer-card--sesame',
    cta: 'Shop Now',
    ctaBelow: true,
    href: '/explorations/sesame-sale',
  },
  ...CARDS.slice(1),
].map((c) => ({ ...c, ctaBelow: true })); // every button sits below the text, not over the picture (owner, 2026-12-07); the live modal keeps them over the picture
