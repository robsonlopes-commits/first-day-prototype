import usePageClass from '../../lib/usePageClass.js';
import TempSubnav from '../../sections/TempSubnav.jsx';
import PbfcmGiftProgress from '../../sections/PbfcmGiftProgress.jsx';
import PbfcmProductCarousel from '../../sections/PbfcmProductCarousel.jsx';
import HomepageTrustSection from '../../sections/HomepageTrustSection.jsx';
import PbfcmComparisonTable from '../../sections/PbfcmComparisonTable.jsx';
import PbfcmFeatureSplit from '../../sections/PbfcmFeatureSplit.jsx';
import SesameAnnouncement from '../../sections/explorations/sesame/SesameAnnouncement.jsx';
import { STARTER } from '../../sections/explorations/sesame/LimitedModal.jsx';
import { customImg } from '../../lib/assets.js';
import { TRUST_HOME, COMPARISON_SALE, FEATURE_SPLIT_SALE_BOTTOM } from '../../data/sharedSections.js';
import { SALE_PRODUCT_CAROUSELS } from '../../data/carouselConfigs.js';
import { SALE_SUBNAV } from '../../data/sale.js';

// EXPLORATION: /explorations/sesame-sale. A COPY of /pages/sale (src/pages/Sale.jsx) where Sesame Street is a category (owner, 2026-12-07): a first pill in the sub navigation and a first group of products
// with the three Sesame Street editions (Toddlers' Multi, Toddlers' Probiotic, Toddlers' Starter Pack), each one linking to the Sesame edition of its page (?sesame=1 opens it directly).
// The "Sesame Street X First Day" card of the offers modal (SesameAnnouncement) lands here. Everything else is the live page, untouched.
const SESAME_PILL = {
  id: 'pill_sesame', type: 'pill',
  settings: { ...SALE_SUBNAV.blocks[0].settings, label: 'Sesame Street', icon: '🌳', target_id: 'sesame' },
};
const SUBNAV = { ...SALE_SUBNAV, blocks: [SESAME_PILL, ...SALE_SUBNAV.blocks] };

const base = SALE_PRODUCT_CAROUSELS[0]; // same look as the live groups
const SESAME_CAROUSEL = {
  ...base,
  id: 'ss_sale_carousel',
  anchorId: 'sesame',
  title: 'Sesame Street Limited Edition',
  paddingTop: 16,
  blocks: [
    { handle: 'the-no-junk-toddlers-multivitamin', url: '/explorations/sesame-toddlers-multi?sesame=1', customImage: customImg('ss-card-multi.jpg'), showBadge: true, badgeText: 'Limited Edition' },
    { handle: 'toddlers-3-in-1-probiotic', url: '/explorations/sesame-toddlers-probiotic?sesame=1', customImage: customImg('ss-card-probiotic.jpg'), showBadge: true, badgeText: 'Limited Edition' },
    { handle: STARTER.handle, product: STARTER, url: '/explorations/sesame-toddlers-bundle?sesame=1', customImage: customImg('ss-card-pack.jpg'), showBadge: true, badgeText: 'Limited Edition' },
  ],
};
// the live "Save More with Starter Bundles" group lost its top padding because it came first: now it follows the Sesame Street group
const LIVE = SALE_PRODUCT_CAROUSELS.map((c, i) => (i === 0 ? { ...c, paddingTop: 20 } : c));

export default function SesameSale() {
  usePageClass('template-page bfcm-categories');
  return (
    <>
      <TempSubnav {...SUBNAV} />
      <PbfcmGiftProgress show={false} />
      <PbfcmProductCarousel key={SESAME_CAROUSEL.id} {...SESAME_CAROUSEL} />
      {LIVE.map((c) => <PbfcmProductCarousel key={c.id} {...c} />)}
      <HomepageTrustSection {...TRUST_HOME} />
      <PbfcmComparisonTable {...COMPARISON_SALE} />
      <PbfcmFeatureSplit {...FEATURE_SPLIT_SALE_BOTTOM} />
      <SesameAnnouncement />
    </>
  );
}
