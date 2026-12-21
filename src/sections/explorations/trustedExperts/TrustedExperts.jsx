import { useCallback, useEffect, useRef, useState } from 'react';
import Img from '../../../components/Img.jsx';
import { VERIFIED } from '../../frontrowmdIcons.js';
import { extImg } from '../../../lib/assets.js';
import './trustedExperts.css';

// EXPLORATION SECTION: "Trusted Experts" for the Home. Built from the ClickUp task "Medical Board Concept for Trust" and the Slack thread about it (2026-12-17 and 18):
//   * the headline says "experts", never "medical board"
//   * two kinds of people: the Scientific Advisors (Harvard and Yale) and the experts who recommend First Day (a pharmacist and the clinicians on FrontrowMD)
//   * no badges on the cards; the details of each person sit behind an info icon that only shows on hover (always visible on touch screens, tap to open)
//   * a carousel that follows the page grid (the product carousel of the Home: 64px side padding on desktop, 16px on mobile, 4 cards per view, round arrows and dots under the track)
// Facts come from production. Scientists: src/data/pdpLegacySections.js "Our Scientific Advisors". Clinicians: the FrontrowMD widgets live on firstday.com
// (qual widget product 4197 for the two pediatricians with their evaluations, the "Clinicians who shared this product" modal for the rest) and the public FrontrowMD profile API
// (app.thefrontrowhealth.com/api/consumers/provider_profiles/<slug>: specialty, is_doctor, location), all read 2026-12-18.
// FrontrowMD only stores 100px portraits (no larger version on its CDN or in its API), so the clinician cards use a round avatar at its native size instead of a full photo.
// Anything marked `pending` is NOT confirmed yet.
const SCIENTISTS = [
  {
    id: 'chen',
    name: 'Dr. Lei Chen',
    creds: 'MD, MHS',
    role: 'Pediatrician, Yale University',
    photo: '/assets/experts/chen.jpg',
    pos: '50% 38%',
    details: 'A pediatrician at Yale University. He earned his medical degree at New York University in 1997 and a Master of Health Science at the Yale School of Medicine in 2010.',
  },
  {
    id: 'giovannucci',
    name: 'Dr. Ed Giovannucci',
    creds: 'MD, MPH, ScD',
    role: 'Professor of Nutrition and Epidemiology, Harvard',
    photo: '/assets/experts/ed.jpg',
    pos: '50% 40%',
    details: 'A professor of Nutrition and Epidemiology at Harvard. He earned his medical degree at the University of Pittsburgh in 1984, then spent 8 years at Harvard on his Doctor of Science degree.',
  },
  {
    id: 'phil',
    name: 'Phil',
    creds: "Phil's My Pharmacist", // pending: full name and credentials to confirm with Phil
    role: 'Pharmacist',
    photo: '/assets/experts/phil.jpg',
    pos: '50% 30%',
    details: "A pharmacist and the voice behind Phil's My Pharmacist. He shares First Day with his community.", // pending: bio to confirm with Phil
  },
];

const where = (c) => `Pediatrician in ${c}.`;
const SHARES = 'Shares First Day with patients on FrontrowMD';
const NETWORK = 'Shares First Day with patients on FrontrowMD, an independent platform. Clinicians are never compensated for sharing.';
const EVAL = 'Evaluated the Kids\u2019 Multi on FrontrowMD. Clinicians can receive product samples and are never compensated to submit evaluations.';
const CLINICIANS = [
  { id: 'caputo', name: 'Dr. Enza Caputo', creds: 'MD', role: 'Pediatrics, 37 years in practice', img: 'qp5jngl05tsjlwbi65fhg1swj8os', says: '\u201CKids daily multivitamin made with easily absorbable nutrients\u201D', details: `Pediatrician with 37 years in practice. ${EVAL}` },
  { id: 'nikolaidis', name: 'Dr. Andreas Nikolaidis', creds: 'MD', role: 'Pediatrics, 30 years in practice', img: '5xb6ex7x00p07wwhzprtmp018055', says: '\u201CSuperfood blend supports nutrient intake for healthy growth and development\u201D', details: `Pediatrician with 30 years in practice. ${EVAL}` },
  { id: 'jassey', name: 'Dr. Jonathan Jassey', creds: 'Pediatrician', role: 'Dix Hills, NY', img: 'jgsl01mi7a7e9lg1x6m43i59je9i', says: SHARES, details: `${where('Dix Hills, NY')} ${NETWORK}` },
  { id: 'garcia', name: 'Dr. Alicia Rodriguez Garcia', creds: 'Pediatrician', role: 'Panama City Beach, FL', img: 'xoji8pwr7w1bq5scq4ysmzjbhhp2', says: SHARES, details: `${where('Panama City Beach, FL')} ${NETWORK}` },
  { id: 'friedman', name: 'Dr. Traci Friedman', creds: 'Pediatrician', role: 'West Hartford, CT', img: 'bwqjg55boo0kl6l5dcs076w06vt4', says: SHARES, details: `${where('West Hartford, CT')} ${NETWORK}` },
  { id: 'kholwadwala', name: 'Dr. Priya Kholwadwala', creds: 'Pediatrician', role: 'Long Island City, NY', img: 'sjf4b07u7o0hilu5ispjbiq1qk8d', says: SHARES, details: `${where('Long Island City, NY')} ${NETWORK}` },
  { id: 'hull', name: 'Dr. Jane Hull', creds: 'Pediatrician', role: 'Culpeper, VA', img: 'zhskjfjm9ubbfy1xyn0wc0a2tbgv', says: SHARES, details: `${where('Culpeper, VA')} ${NETWORK}` },
  { id: 'zhao', name: 'Dr. Wenying Zhao', creds: 'Pediatrician', role: 'Tampa, FL', img: '3yhp5q1dmuzyb5shp46a1trqzwi5', says: SHARES, details: `${where('Tampa, FL')} ${NETWORK}` },
  { id: 'glass', name: 'Dr. Rachel Glass', creds: 'Pediatrician', role: 'Alma, GA', img: 'gx3szj1x2z744796y6yx6rsarz4b', says: SHARES, details: `${where('Alma, GA')} ${NETWORK}` },
];

const ARROW_PREV = <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const ARROW_NEXT = <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const INFO = <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M10 9v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /><circle cx="10" cy="6.2" r="1.1" fill="currentColor" /></svg>;

// Info icon: only appears when the card is hovered or focused (always visible on touch screens, where there is no hover). Hover or focus on the icon, or a tap, opens the text over the top of the photo.
function InfoTip({ id, text }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`te-info${open ? ' is-open' : ''}`} onMouseLeave={() => setOpen(false)}>
      <button type="button" className="te-info__btn" aria-label="More information" aria-expanded={open} aria-describedby={`te-tip-${id}`} onClick={() => setOpen((o) => !o)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onMouseEnter={() => setOpen(true)}>
        <span className="te-info__dot">{INFO}</span>
      </button>
      <p id={`te-tip-${id}`} role="tooltip" className="te-info__tip">{text}</p>
    </div>
  );
}

function Info({ name, creds, role }) {
  return (
    <div className="te-card__info">
      <p className="te-card__name">{name}</p>
      <p className="te-card__creds">{creds}</p>
      <p className="te-card__role">{role}</p>
    </div>
  );
}

function ScientistCard({ e }) {
  return (
    <li className="te-card">
      <div className="te-card__photo">
        <Img src={e.photo} alt={`${e.name}, ${e.role}`} style={{ objectPosition: e.pos }} loading="lazy" />
        <InfoTip id={e.id} text={e.details} />
      </div>
      <Info {...e} />
    </li>
  );
}

function ClinicianCard({ c }) {
  return (
    <li className="te-card">
      <div className="te-card__photo te-cl">
        <Img className="te-cl__avatar" src={extImg(`assets.app.thefrontrowhealth.com/${c.img}`)} alt={c.name} loading="lazy" />
        <p className="te-cl__verified"><span className="te-cl__check" dangerouslySetInnerHTML={{ __html: VERIFIED }} />Verified clinician</p>
        <p className="te-cl__says">{c.says}</p>
        <InfoTip id={c.id} text={c.details} />
      </div>
      <Info name={c.name} creds={c.creds} role={c.role} />
    </li>
  );
}

// Same behavior as the product carousel of the Home: round arrows, dots, scroll by one page. State only changes when a value really changes.
function useCarouselNav(trackRef) {
  const [nav, setNav] = useState({ prev: true, next: false, dots: 0, active: 0 });
  const GAP = 12;
  const update = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const page = t.clientWidth + GAP;
    const max = t.scrollWidth - t.clientWidth;
    const dots = max <= 2 ? 0 : Math.ceil(max / page) + 1;
    let active = t.scrollLeft >= max - 5 ? dots - 1 : Math.round(t.scrollLeft / page);
    active = Math.min(Math.max(active, 0), Math.max(dots - 1, 0));
    setNav((p) => (p.prev === (t.scrollLeft <= 0) && p.next === (t.scrollLeft >= max - 1) && p.dots === dots && p.active === active ? p : { prev: t.scrollLeft <= 0, next: t.scrollLeft >= max - 1, dots, active }));
  }, [trackRef]);
  useEffect(() => {
    const t = trackRef.current;
    update();
    t.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { t.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [trackRef, update]);
  const goTo = (i) => { const t = trackRef.current; t.scrollTo({ left: Math.max(0, Math.min(i * (t.clientWidth + GAP), t.scrollWidth - t.clientWidth)), behavior: 'smooth' }); };
  const scrollBy = (dir) => { const t = trackRef.current; goTo(Math.round(t.scrollLeft / (t.clientWidth + GAP)) + dir); }; // by page index, so two quick clicks never land between pages
  return { nav, scrollBy, goTo };
}

export default function TrustedExperts() {
  const trackRef = useRef(null);
  const { nav, scrollBy, goTo } = useCarouselNav(trackRef);
  return (
    <section className="te" aria-labelledby="te-title">
      <div className="te__wrap">
        <div className="te__head">
          <span className="te-eyebrow">Trusted Experts</span>
          <h2 id="te-title" className="te__title">Experts Who Stand Behind <strong>First Day</strong></h2>
          <p className="te__sub">Harvard and Yale scientists guide how we formulate. Pharmacists and clinicians recommend what they trust.</p>
        </div>
        <ul className="te__track" ref={trackRef} aria-label="Experts who stand behind First Day">
          {SCIENTISTS.map((e) => <ScientistCard key={e.id} e={e} />)}
          {CLINICIANS.map((c) => <ClinicianCard key={c.id} c={c} />)}
        </ul>
        <div className="te__nav" aria-label="Carousel navigation">
          <button type="button" className={`te__arrow${nav.prev ? ' disabled' : ''}`} aria-label="View previous experts" aria-disabled={nav.prev} onClick={() => scrollBy(-1)}>{ARROW_PREV}</button>
          <div className="te__dots" aria-hidden="true">
            {Array.from({ length: nav.dots }, (_, i) => <span key={i} className={`te__dot${i === nav.active ? ' active' : ''}`} onClick={() => goTo(i)} />)}
          </div>
          <button type="button" className={`te__arrow${nav.next ? ' disabled' : ''}`} aria-label="View next experts" aria-disabled={nav.next} onClick={() => scrollBy(1)}>{ARROW_NEXT}</button>
        </div>
      </div>
    </section>
  );
}
