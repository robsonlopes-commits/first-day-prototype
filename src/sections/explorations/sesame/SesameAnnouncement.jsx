import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { LOGO } from './ss.jsx';
import SaleDialog from '../../../layout/SaleDialog.jsx';
import { SESAME_OFFER_CARDS, SESAME_OFFER_HEADING, SESAME_OFFER_SUBHEADING } from './SesameOffers.jsx';
import './sesameAnnouncement.css';

// EXPLORATION Sesame Street (the Home): the Sesame Street version of the announcement bar (layout/AnnouncementBar.jsx). The real bar is hidden while this page is open (a body class) and this
// one is drawn in the same place, inside the same section of the layout, so the header and the rest of the layout are not touched. It is a sky with little clouds that drift (no lawn),
// the Sesame Street logo (2D, unaltered), the news and a small badge. A click opens the existing "Limited Time Offers" modal of the site (layout/SaleDialog.jsx, the same one the real bar opens; owner, 2026-12-07), with only its first card changed to the Sesame Street card (SesameOffers.jsx).
const A = '/assets/sesame';

export default function SesameAnnouncement() {
  const [host, setHost] = useState(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const el = document.getElementById('shopify-section-announcement');
    if (!el) return undefined;
    document.body.classList.add('ss-home-bar');
    setHost(el);
    return () => document.body.classList.remove('ss-home-bar');
  }, []);
  if (!host) return null;
  return createPortal(
    <div className="ss-ann">
      <button type="button" className="ss-ann__btn" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label="Open sales dialog">
        <span className="ss-ann__sky" aria-hidden="true">
          <img className="ss-ann__cloud ss-ann__cloud--1" src={`${A}/park/p-cloud1.webp`} alt="" draggable="false" />
          <img className="ss-ann__cloud ss-ann__cloud--2" src={`${A}/park/p-cloud3.webp`} alt="" draggable="false" />
          <img className="ss-ann__cloud ss-ann__cloud--3" src={`${A}/park/p-cloud5.webp`} alt="" draggable="false" />
        </span>
        <span className="ss-ann__row">
          <img className="ss-ann__logo" src={LOGO} alt="" aria-hidden="true" draggable="false" />
          <span className="ss-ann__text">New <strong>Limited Edition</strong></span>
          <span className="ss-ann__badge">See What&rsquo;s New</span>
          <svg className="ss-ann__arrow" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13.6308 17.2157L12.9846 16.5454L17.0731 12.4569H5.15381V11.5339H17.0731L12.9846 7.44542L13.6308 6.78467L18.8463 12.0002L13.6308 17.2157Z" fill="currentColor" /></svg>
        </span>
      </button>
      <SaleDialog open={open} onClose={() => setOpen(false)} cards={SESAME_OFFER_CARDS} heading={SESAME_OFFER_HEADING} subheading={SESAME_OFFER_SUBHEADING} className="sale-dialog--sesame" />
    </div>,
    host,
  );
}
