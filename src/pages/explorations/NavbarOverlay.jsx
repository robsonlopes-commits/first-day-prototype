import usePageClass from '../../lib/usePageClass.js';
import NewYearHero from '../../sections/explorations/navbarOverlay/NewYearHero.jsx';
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
import { TRUST_HOME, COMPARISON_HOME, BENEFITS_HOME, TEMP_HERO_HOME } from '../../data/sharedSections.js';
import { HOME_PRODUCT_CAROUSEL } from '../../data/carouselConfigs.js';

// EXPLORATION: /explorations/navbar-overlay. Started 2026-12-28 from the Home (src/pages/Home.jsx).
// Matches firstday.com as of that day in the announcement bar, header menu and hero only (New Year hero); the sections
// below the hero are still the prototype Home. Bar and menu are swapped in layout/Shell.jsx for this route only.
// The overlay: an open desktop menu is solid white with a dark overlay over the page below (navbarOverlay/header.css).
export default function NavbarOverlay() {
  usePageClass('template-index hp01-v2');
  return (
    <>
      <NewYearHero />
      <TempDtopCatSlider />
      <PbfcmProductCarousel {...HOME_PRODUCT_CAROUSEL} />
      <HomepageProblemSection />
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
