import { useEffect, useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import usePageClass from '../../lib/usePageClass.js';
import IngredientsPopup from '../../components/IngredientsPopup.jsx';
import { LANDING, TRUST_LP, COMPARISON_LP } from '../../data/landing.js';
import { TEMPLATE } from '../../data/landingTemplate.js';
import { TEMP_HERO_HOME, BENEFITS_HOME } from '../../data/sharedSections.js';
import TempReploHero from '../../sections/TempReploHero.jsx';
import TempHero from '../../sections/TempHero.jsx';
import Benefits from '../../sections/Benefits.jsx';
import FrontrowBrandBand from '../../sections/FrontrowBrandBand.jsx';
import AccordionBlock from '../../sections/AccordionBlock.jsx';
import StandaloneProduct from '../../sections/StandaloneProduct.jsx';
import TempSelloutNotice from '../../sections/TempSelloutNotice.jsx';
import TimelineSection from '../../sections/TimelineSection.jsx';
import HomepageTrustSection from '../../sections/HomepageTrustSection.jsx';
import PbfcmComparisonTable from '../../sections/PbfcmComparisonTable.jsx';
import Apps from '../../sections/Apps.jsx';
import Seam from '../../sections/explorations/sesame/Seam.jsx';
import SesameFx from '../../sections/explorations/sesame/Fx.jsx';
import { Stick, LOGO, useSofiaInIframes } from '../../sections/explorations/sesame/ss.jsx';
import { SignBadge, CountBubble, CountSection, MeetTheGang, celebrate, duckRain } from '../../sections/explorations/sesame/Sections.jsx';
import HeroVideo from './BtsHeroVideo.jsx';
import '../../sections/explorations/sesame/sesame.css';
import FooterLegal from '../../sections/explorations/sesame/FooterLegal.jsx';

// The Sesame Street EDITION of a Behind the Science landing (the pages start directly as this edition: no "Choose The Edition" picker, owner 2026-11-25). One layout for
// every audience, one config per page (SesameToddlersBtsStyled.jsx, SesameToddlersProbioticBtsStyled.jsx). Rules: the Sesame Workshop license guidelines (the characters only say
// catchphrases or generic phrases and never touch the product or give a call to action; one lead character per section; to scale; the 2D logo; the legal notice), the playbook of the skill
// `sesame-streetize` (every picture slot stays a FILE, the library art only sits on top, only Sofia Pro, no shadows, flat waves between the sections) and what was learned on the PDPs
// (the scroll scene right under the buy box, "Limited Edition", the generic Meet The Gang, a closing without a character). Header and footer are the real ones.
//
// cfg = { audience, vanity, gallery(c) -> [file, alt, overlay?][], headline, video, acc1: { heading, image, sticker }, acc2: { heading, image, sticker }, timeline?: { line1, line2, image, sticker },
//         stats[], trust, comparison, founder, closing: { heading, subheading }, gang[], scene (a node: the scroll scene) }
const SKY = '#d6efff'; const MINT = '#d4f5df'; const LILAC = '#e8dcfa'; const WHITE = '#ffffff'; const NAVY = '#2C3E50'; const CREAM = '#fff4c2'; const PALE = '#f2fbff'; // PALE = the own color of the comparison section
const sh = (name) => (name ? `shopify://shop_images/${name}` : '');
const T = TEMPLATE;
const withCss = (sec, extra = {}) => ({ ...sec.settings, custom_css: sec.custom_css || [], ...extra });
const sid = (id) => `shopify-section-${id}`;

function accordionProps(sec, c, image) {
  return {
    id: sec.id,
    settings: { ...withCss(sec), heading: c.heading, subheading: c.sub || '', image: image || sh(c.image), image_mobile: image || sh(c.image), image_pos: c.imgPos, image_h: c.imgH },
    blocks: c.items.map((it, i) => ({
      id: `${sec.id}-${i}`,
      settings: { icon: it.icon.startsWith('/') ? it.icon : sh(it.icon), icon_alt: it.alt || '', icon_pos: it.pos, heading: it.title, content: it.body },
    })),
  };
}

// the Sesame Street logo at the top of the hero text column (2D, unaltered, clear space around it; tap it: the ducks fall, like the sign of the buy box). The hero has no slot for it, so it is
// inserted as the first child of the column after mount
function HeroLogo({ sec }) {
  const [hosts, setHosts] = useState([]);
  useLayoutEffect(() => {
    const made = [];
    const mount = () => {
      document.querySelectorAll(`#${sec} .v1-hero-left-content`).forEach((col) => {
        if (col.querySelector(':scope > .ss-hero-logo')) return;
        const d = document.createElement('div'); d.className = 'ss-hero-logo'; col.insertBefore(d, col.firstChild); made.push(d);
      });
      setHosts([...document.querySelectorAll(`#${sec} .ss-hero-logo`)]);
    };
    mount(); const t = window.setTimeout(mount, 600);
    return () => { window.clearTimeout(t); made.forEach((d) => d.remove()); };
  }, [sec]);
  return hosts.map((h, i) => createPortal(
    <button type="button" className="ss-hero-logo__btn" onClick={duckRain} aria-label="Sesame Street edition. Tap for a surprise."><img src={LOGO} alt="" draggable="false" /></button>, h, `l${i}`));
}

export default function SesameBtsEdition({ cfg, editionPicker }) {
  usePageClass('template-page lp-BTS-master');
  useSofiaInIframes();
  useEffect(() => { document.body.classList.add('sesame-street'); return () => document.body.classList.remove('sesame-street'); }, []);
  const c = LANDING[cfg.audience];
  const P = { ...c.product, gallery: cfg.gallery(c), vanity: cfg.vanity };

  const heroSec = T.temp_replo_hero_RkYkXc;
  const hero = {
    ...withCss(heroSec),
    headline: cfg.headline, description: c.hero.description, cta_text: c.hero.cta, stars_text: c.hero.starsText,
    hero_image: '', hero_image_mobile: '', mobile_image_full_width: c.hero.mobileImageFullWidth, // the hero video takes the place of the picture (BtsHeroVideo.jsx, in the .v1-hero-image-placeholder slot)
  };
  const heroBlocks = heroSec.blocks.map((b) => (b.type === 'temp-testimonial'
    ? { ...b, settings: { ...b.settings, avatar: sh(c.hero.creator.avatar), name: c.hero.creator.name, quote: c.hero.creator.quote } }
    : b));
  const spSec = T.standalone_product_PMRdVC;
  const sellSec = T.temp_sellout_notice_WQzDBM;
  const tlSec = T.timeline_section_N69qEe;
  const lastSec = T.temp_replo_hero_3dPiJD;
  const last = { ...withCss(lastSec), headline: cfg.founder, description: c.founder.description, cta_text: c.founder.cta, hero_image: sh(c.founder.image), hero_image_mobile: sh(c.founder.image) };
  const R = c.reviews;
  const reviews = {
    average: parseFloat(R.rating), count: R.count.replace(/ reviews$/, ''), summary: R.summary, highlights: R.highlights,
    reviews: R.items.map((r) => ({ rating: r.stars, name: r.name, date: r.date, title: r.title, body: r.body })),
  };
  // the symptom/helper icons are the LIVE icons in a colored round badge (a character next to a claim would be a character promoting a benefit)
  const acc1 = { ...c.accordion1, heading: cfg.acc1.heading, sub: '' };
  const acc2 = { ...c.accordion2, heading: cfg.acc2.heading };
  const trust = { ...TRUST_LP, settings: { ...TRUST_LP.settings, heading: cfg.trust } };
  const comparison = { ...COMPARISON_LP, settings: { ...COMPARISON_LP.settings, title: cfg.comparison, ...(c.compareLabel ? { onetime_label: c.compareLabel } : {}) } };
  const tl = cfg.timeline;
  const timeline = tl ? c.timeline.items.map((it, i) => ({ id: `m-${i}`, settings: { image: i === 0 && tl.image ? tl.image : sh(it.image), image_alt: it.title, image_pos: i === 0 && tl.image ? '50% 40%' : it.pos, badge_label: it.badge, title: it.title, description: it.body } })) : null;
  const CLOSING = {
    ...TEMP_HERO_HOME.settings, anchor_id: '', heading_tag: 'h2', aria_label: 'Order the Sesame Street edition',
    heading: cfg.closing.heading, subheading: cfg.closing.subheading,
    button_text: 'Order Today', button_aria: 'Order Today', button_link: '#top', secondary_text: '', padding_desktop: 120, padding_mobile: 84,
  };
  const acc1Id = T.accordion_block_driBft.id; const acc2Id = T.accordion_block_QpghhN.id;

  return (
    <div className="ss-page ss-page--bts">
      <TempReploHero id={heroSec.id} settings={hero} blocks={heroBlocks} />
      <HeroLogo sec={sid(heroSec.id)} />
      <HeroVideo video={cfg.video} />
      <Seam from={WHITE} to={NAVY} />
      <FrontrowBrandBand id={T.custom_liquid_rkHyT8.id} />
      <Seam from={NAVY} to={WHITE} />
      <AccordionBlock {...accordionProps(T.accordion_block_driBft, acc1, cfg.acc1.image)} />
      {cfg.acc1.sticker && <Stick sec={sid(acc1Id)} target=".accordion-block__image-wrapper">{cfg.acc1.sticker}</Stick>}
      <StandaloneProduct id={spSec.id} settings={withCss(spSec)} blocks={spSec.blocks} product={P}
        ex={{ slotInfoTop: <SignBadge wiggle fun="Tap the sign for a squeaky surprise!" />, slotQtyHeader: ({ qty }) => <CountBubble qty={qty} unit="bottle" />, slotAfterQty: editionPicker, onAddToCart: celebrate }} />
      <TempSelloutNotice id={sellSec.id} settings={sellSec.settings} />
      {cfg.scene /* the scroll scene right under the buy box, like the PDPs */}
      <Seam from={tl ? SKY : CREAM} to="transparent" flip className="ss-seam--up" /> {/* the wave of the next section lies over the end of the picture of the scene */}
      {tl ? (
        <>
          <TimelineSection id={tlSec.id}
            settings={{ ...tlSec.settings, heading_line_1: tl.line1, heading_line_2: tl.line2, accessibility_label: `${tl.line1} ${tl.line2}`, background_color: SKY }}
            blocks={timeline} />
          {tl.sticker && <Stick sec={sid(tlSec.id)} target=".kids-timeline__heading-wrap">{tl.sticker}</Stick>}
          <Seam from={SKY} to={CREAM} />
        </>
      ) : null}
      <CountSection bg={CREAM} stats={cfg.stats} title="Four Numbers Worth Counting" sub="Count along, neighbor!" friends={false} />
      <Seam from={CREAM} to={WHITE} />
      <HomepageTrustSection {...trust} />
      <Seam from={WHITE} to={LILAC} />
      <AccordionBlock {...accordionProps(T.accordion_block_QpghhN, acc2, cfg.acc2.image)} />
      {cfg.acc2.sticker && <Stick sec={sid(acc2Id)} target=".accordion-block__image-wrapper">{cfg.acc2.sticker}</Stick>}
      <Seam from={LILAC} to={PALE} />
      <PbfcmComparisonTable {...comparison} />
      <Seam from={PALE} to={WHITE} />
      <Apps id={T['1771530273b0a25f6d'].id} settings={T['1771530273b0a25f6d'].settings} customCss={[]} reviews={reviews} productTitle={P.title} />
      <MeetTheGang scaled waveFrom="#ffffff" gang={cfg.gang} />
      <Seam from="#86cf84" to={WHITE} />
      <TempReploHero id={lastSec.id} settings={last} blocks={[]} />
      <Seam from={WHITE} to="transparent" className="ss-seam--up" flip />
      <div className="ss-cta">
        <TempHero id="ss-closing" settings={CLOSING} />
        <img className="ss-cta__logo" src={LOGO} alt="Sesame Street" draggable="false" />
        <Benefits {...BENEFITS_HOME} />
      </div>
      <p className="ss-legal">Sesame Street® and associated characters, trademarks and design elements are owned and licensed by Sesame Workshop. © 2026 Sesame Workshop. All Rights Reserved.</p>
      <FooterLegal />
      <IngredientsPopup />
      <SesameFx />
    </div>
  );
}
