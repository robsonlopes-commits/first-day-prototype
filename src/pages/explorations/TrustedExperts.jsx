import usePageClass from '../../lib/usePageClass.js';
import HomepageHeroNew from '../../sections/HomepageHeroNew.jsx';
import TempDtopCatSlider from '../../sections/TempDtopCatSlider.jsx';
import PbfcmProductCarousel from '../../sections/PbfcmProductCarousel.jsx';
import HomepageProblemSection from '../../sections/HomepageProblemSection.jsx';
import FdCategoriesModule from '../../sections/FdCategoriesModule.jsx';
import PbfcmCouponBanner from '../../sections/PbfcmCouponBanner.jsx';
import HomepageTrustSection from '../../sections/HomepageTrustSection.jsx';
import HomepageVideoSection from '../../sections/HomepageVideoSection.jsx';
import PbfcmComparisonTable from '../../sections/PbfcmComparisonTable.jsx';
import TempHero from '../../sections/TempHero.jsx';
import Benefits from '../../sections/Benefits.jsx';
import TrustedExperts from '../../sections/explorations/trustedExperts/TrustedExperts.jsx';
import { TRUST_HOME, COMPARISON_HOME, BENEFITS_HOME, TEMP_HERO_HOME } from '../../data/sharedSections.js';
import { HOME_PRODUCT_CAROUSEL } from '../../data/carouselConfigs.js';

// EXPLORATION: /explorations/trusted-experts. A COPY of the Home (src/pages/Home.jsx) with ONE new section, "Trusted Experts" (ClickUp task "Medical Board Concept for Trust").
// It sits right after the problem section ("Our food is not what it used to be") and before the categories: first the problem, then who stands behind the answer.
// Header and footer stay the real ones (Shell). Every other section is the production one, untouched.
export default function TrustedExpertsHome() {
  usePageClass('template-index hp01-v2');
  return (
    <>
      <HomepageHeroNew />
      <TempDtopCatSlider />
      <PbfcmProductCarousel {...HOME_PRODUCT_CAROUSEL} />
      <HomepageProblemSection />
      <TrustedExperts />
      <FdCategoriesModule />
      <PbfcmCouponBanner />
      <HomepageTrustSection {...TRUST_HOME} />
      <HomepageVideoSection />
      <PbfcmComparisonTable {...COMPARISON_HOME} />
      <TempHero {...TEMP_HERO_HOME} />
      <Benefits {...BENEFITS_HOME} />
    </>
  );
}
