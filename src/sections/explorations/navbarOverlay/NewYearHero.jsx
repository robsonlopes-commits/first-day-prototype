import { useEffect } from 'react';
import SiteLink from '../../../layout/SiteLink.jsx';
import { shopImg } from '../../../lib/assets.js';
import heroScript from './newYearHeroScript.js';
import columns from './newYearHeroPhotos.js';
import './newYearHero.css';

// The production New Year hero (homepage_hero_new on firstday.com, captured 2026-12-28): same markup,
// class names, styles and script. Copy and links are the production ones.
const ID = 'nyh';
const c = (name) => `homepage-hero-new__${name}-${ID}`;
const PHRASES = ["Kids' Needs", "Teens' Needs", "Family's Needs"];
const LOGOS = [
  ['US_Weekly.svg', 53],
  ['NBC.svg', 49],
  ['ABC.svg', 69],
  ['Forbes.svg', 50],
  ['Yahoo.svg', 28],
];
const STAR = 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z';

function Photo({ photo, repeat }) {
  return (
    <div className={`${c('image-item')}${photo.season ? ' is-season-tile is-present' : ''}`} aria-hidden={repeat || undefined}>
      <img
        src={shopImg(photo.file)}
        alt={repeat ? '' : photo.alt}
        width="400"
        height={photo.height}
        loading={repeat ? 'lazy' : 'eager'}
        decoding="async"
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
    </div>
  );
}

export default function NewYearHero() {
  useEffect(() => {
    let section = null;
    heroScript(ID, { register: (_, api) => { section = api; } });
    section?.init();
    return () => section?.destroy();
  }, []);

  return (
    <div className="shopify-section homepage-hero-new-section">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gochi+Hand&text=psst...+tap+one&display=swap" />
      <section className={`homepage-hero-new-${ID} is-season-${ID} tone-dark-${ID} glow-on-${ID} confetti-on-${ID}`} data-section-id={ID} data-season-end="2027-01-31">
        <div className={c('glow')} aria-hidden="true" />
        <canvas className={c('confetti')} aria-hidden="true" />
        <div className={c('container')}>
          <div className={c('grid')}>
            <div className={c('content')}>
              <div className={`${c('chip')} homepage-hero-new__chip--streak-${ID}`}>
                <span>Your daily habit starts today</span>
                <span className={c('streak')} aria-hidden="true">
                  {Array.from({ length: 7 }, (_, i) => <span key={i} className={`${c('streak-box')}${i === 0 ? ' is-filled' : ''}`} />)}
                </span>
              </div>
              <h1 className={c('title')}>
                <span className={`${c('title-prefix')} homepage-hero-new__title-prefix--desktop-${ID}`}>One easy habit that covers your&nbsp;</span>
                <span className={`${c('title-prefix')} homepage-hero-new__title-prefix--mobile-${ID}`}>One easy habit that covers your&nbsp;</span>
                <span className={`text-flip-${ID}`} aria-live="polite" data-text-flip data-duration="3" role="button" tabIndex={0} aria-label="Celebrate" data-ss-celebrate="">
                  <span className={`text-flip__wrapper-${ID}`}>
                    {PHRASES.map((phrase, i) => (
                      <div key={phrase} className={`text-flip__item-${ID}${i === 0 ? ' is-active' : ''}`} data-text-flip-item="">{phrase}</div>
                    ))}
                  </span>
                </span>
              </h1>
              <p className={c('description')}>
                Skip the 12-step plan. A daily gummy or scoop takes seconds, tastes good, and helps close the nutrient gaps that busy weeks leave behind.
              </p>
              <div className={`${c('cta-container')} homepage-hero-new__cta-container--stacked-${ID}`}>
                <div className={c('buttons')}>
                  <SiteLink href="/pages/sale" className={c('cta')}>Shop All</SiteLink>
                  <SiteLink href="/pages/family-bundle-builder-evergreen" className={`${c('cta')} homepage-hero-new__cta--secondary-${ID}`}>Build a Bundle</SiteLink>
                </div>
                <div className={c('rating')}>
                  <span className={c('rating-stars')}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d={STAR} /></svg>
                    ))}
                  </span>
                  <span> 4.8 stars from 12,322+ reviewers</span>
                </div>
              </div>
            </div>
            <div className={`${c('images-wrapper')} has-hint-${ID}`}>
              <div className={c('images')} data-parallax-container="">
                <p className={c('hint')} data-ss-hint="" aria-hidden="true">
                  <span className={c('hint-text')}>psst... tap one</span>
                  <svg className={c('hint-arrow')} viewBox="0 0 40 52" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                    <path d="M6 5c14-2 26 6 24 18-1.5 9-10 10-9 3 1-6 10-4 9 9-.6 7-3 11-5 14" />
                    <path d="M17 41l8 9 6-11" />
                  </svg>
                </p>
                <div className={c('image-grid')}>
                  {columns.map((photos, col) => (
                    <div key={col} className={`${c('image-column')} homepage-hero-new__image-column-${ID}--${col + 1}`} data-parallax-column={col % 2 ? 'down' : 'up'}>
                      {photos.map((photo, i) => <Photo key={i} photo={photo} />)}
                      {photos.map((photo, i) => <Photo key={`repeat-${i}`} photo={photo} repeat />)}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`partners-logo-bar-${ID}`}>
          <div className={`partners-logo-bar__container-${ID}`}>
            <div className={`partners-logo-bar__logos-${ID}`} role="group" aria-label="Press logos" tabIndex={0}>
              {LOGOS.map(([file, height]) => (
                <div key={file} className={`partners-logo-bar__logo-${ID}`}>
                  <img src={shopImg(file)} alt="Press logo" width="200" height={height} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
