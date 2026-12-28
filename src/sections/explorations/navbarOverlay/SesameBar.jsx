import SiteLink from '../../../layout/SiteLink.jsx';
import { shopImg, extImg } from '../../../lib/assets.js';
import './sesameBar.css';

// The announcement bar live on firstday.com on 2026-12-28 (Sesame Street "Special Edition").
const cloud = (n) => extImg(`firstday.com/cdn/shop/t/569/assets/fd-sesame-p-cloud${n}.avif`);

export default function SesameBar() {
  return (
    <div className="shopify-section">
      <SiteLink className="ss-ann" href="/pages/sale">
        {[1, 3, 5].map((file, i) => (
          <img key={file} className={`ss-ann__cloud ss-ann__cloud--${i + 1}`} src={cloud(file)} alt="" width="64" height="22" />
        ))}
        <span className="ss-ann__row">
          <img className="ss-ann__logo" src={shopImg('sesame-street-logo.svg')} alt="Sesame Street" width="198" height="77" />
          <span className="ss-ann__text">New <strong>Special Edition</strong></span>
          <span className="ss-ann__badge">See What’s New</span>
          <svg className="sale-announcement-arrow" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M13.6308 17.2157L12.9846 16.5454L17.0731 12.4569H5.15381V11.5339H17.0731L12.9846 7.44542L13.6308 6.78467L18.8463 12.0002L13.6308 17.2157Z" fill="currentColor" />
          </svg>
        </span>
      </SiteLink>
    </div>
  );
}
