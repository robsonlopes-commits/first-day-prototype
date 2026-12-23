import { useCallback, useEffect, useRef, useState } from 'react';
import Img from '../../../components/Img.jsx';
import FdInfoModal from '../../../components/FdInfoModal.jsx';
import './trustedExperts.css';

// EXPLORATION SECTION: "Trusted Experts" for the Home. Built from the ClickUp task "Medical Board Concept for Trust" and the Slack thread about it (2026-12-17 and 18):
//   * the headline says "experts", never "medical board"
//   * two kinds of people: our own (the Harvard and Yale Scientific Advisors, a pharmacist and one scientist of the First Day team) and the partners (physicians, pharmacists and a physical therapist who work with First Day)
//   * no badges on the cards; a tap on a card (plus button in its corner) opens the person in a panel: bottom sheet on mobile (full width photo, drag down to close), centered modal on desktop (the global FdInfoModal)
//   * name, role and credentials sit inside the photo, over a dark gradient (asked by the owner with the live solution cards as the reference; the one gradient on this section)
//   * a carousel that follows the page grid (the same edges and gap as the solution cards below, 4 cards per view, round arrows and dots under the track like the product carousel)
// Facts for the advisors come from production (src/data/pdpLegacySections.js "Our Scientific Advisors").
// Partners: the two Slack messages with the partner list in group C0CTPKZDU0L (2026-12-22) replaced the FrontrowMD clinicians. Credentials were read the same day from:
//   simpson drterrysimpson.com/about and his TikTok | figura uclahealth.org provider page and health.usnews.com (search result summaries) | melillo web.uri.edu and his TikTok
//   malki TikTok @adoseofwellness | tran TikTok @rphreviews and a video label "Paul Tran, RPh" | beldini sundala.com | warsh integrativepediatricsandmedicine.com/about
// Portraits (public/assets/experts/<id>.webp, 4:5) were taken on 2026-12-22 from public pages, matched by the name or the account on the source. Permission to use them is NOT confirmed yet:
//   chen medicine.yale.edu | giovannucci nationalgeographic.com.es (credit Harvard T.H. Chan) | phil philsmypharmacist.com
//   rivera: his company Slack profile photo, cropped (casual; he said on 2026-12-23 that he will send a proper one)
//   simpson TikTok avatar | melillo thedigitaldept.com | malki TikTok Shop HealthPro card posted on LinkedIn
//   tran linktr.ee/TheRphreviews avatar | warsh integrativepediatricsandmedicine.com
//   figura and beldini: sent by the partner team (2026-12-23). The figura file is named "Generated_Image", so it looks AI generated; it is cropped above the coat embroidery, which misspells the surname.
// giovannucci, rivera, malki and tran were AI restored (gemini-nano-banana-2.1) from small or soft files: fine detail is reconstructed, so likeness needs an OK before publishing.
// Anything marked `pending` is NOT confirmed yet.
const SCIENTISTS = [
  {
    id: 'chen',
    name: 'Dr. Lei Chen',
    creds: 'MD, MHS',
    role: 'Pediatrician, Yale University',
    photo: '/assets/experts/chen.webp',
    details: 'A pediatrician at Yale University. He earned his medical degree at New York University in 1997 and a Master of Health Science at the Yale School of Medicine in 2010.',
  },
  {
    id: 'giovannucci',
    name: 'Dr. Ed Giovannucci',
    creds: 'MD, MPH, ScD',
    role: 'Professor of Nutrition and Epidemiology, Harvard',
    photo: '/assets/experts/giovannucci.webp',
    details: 'A professor of Nutrition and Epidemiology at Harvard. He earned his medical degree at the University of Pittsburgh in 1984, then spent 8 years at Harvard on his Doctor of Science degree.',
  },
  {
    id: 'phil',
    name: 'Phil Cowley', // full name from the partner team (2026-12-23)
    creds: "Phil's My Pharmacist", // pending: credentials to confirm with Phil
    role: 'Pharmacist',
    photo: '/assets/experts/phil.webp',
    details: "A pharmacist and the voice behind Phil's My Pharmacist. He shares First Day with his community.", // pending: bio to confirm with Phil
  },
  {
    // First Day employee (not a clinician, no "Dr."): added at Drew's request. Credentials and title as Nicholas sent them (2026-12-23), degree details and publications from the ResearchGate profile "Nicholas L Rivera".
    id: 'rivera',
    name: 'Nicholas Rivera',
    creds: 'MSc, Food Science',
    role: 'Sr. Director of Product & Regulatory Affairs, First Day',
    photo: '/assets/experts/rivera.webp',
    details: 'On the First Day team. Holds a master\u2019s degree in Food Science and Human Nutrition from Colorado State University, with research published in peer reviewed journals.',
  },
];

// Partners. No per card disclosure line (owner decision, 2026-12-22); the subtitle says they partner with First Day. No quotes: nothing here was said by them about First Day.
// Order: malki and beldini go last because their photos are the most casual (owner decision, 2026-12-22).
// Status on the Slack list: simpson past, warsh inactive, melillo upcoming, the others active. Confirm each before publishing.
const PARTNERS = [
  { id: 'simpson', name: 'Dr. Terry Simpson', creds: 'MD, FACS', role: 'Weight Loss Surgeon', photo: '/assets/experts/simpson.webp', details: 'Physician, research scientist and weight loss surgeon. Studied medicine at the University of Chicago and is a Fellow of the American College of Surgeons.' },
  { id: 'figura', name: 'Dr. Myro Figura', creds: 'MD', role: 'Anesthesiologist', photo: '/assets/experts/figura.webp', details: 'Board certified anesthesiologist with a medical degree from Rutgers Robert Wood Johnson Medical School. Known online as Doctor Myro.' },
  { id: 'melillo', name: 'Dr. Ethan Melillo', creds: 'PharmD', role: 'Pharmacist', photo: '/assets/experts/melillo.webp', details: 'Pharmacist and University of Rhode Island pharmacy alum, class of 2017. Known online as MillennialRx for making medicine and skincare simple.' },
  { id: 'tran', name: 'Paul Tran', creds: 'RPh', role: 'Pharmacist', photo: '/assets/experts/tran.webp', details: 'Licensed pharmacist with more than 18 years of experience, known online as RPhReviews.' },
  { id: 'warsh', name: 'Dr. Joel \u201CGator\u201D Warsh', creds: 'MD', role: 'Pediatrician', photo: '/assets/experts/warsh.webp', details: 'Board certified pediatrician and founder of Integrative Pediatrics and Medicine in Los Angeles. Medical degree from Thomas Jefferson.' },
  { id: 'malki', name: 'Riva Malki', creds: 'PharmD', role: 'Pharmacist', photo: '/assets/experts/malki.webp', details: 'Pharmacist and health and wellness creator, known online as A Dose of Wellness.' },
  { id: 'beldini', name: 'Dr. Bianca Beldini', creds: 'DPT, MSOM, LAc', role: 'Physical Therapist and Acupuncturist', photo: '/assets/experts/beldini.webp', details: 'Doctor of Physical Therapy and acupuncturist, working in health and wellness since 1997. Founder of Sundala Wellness in New York.' },
];

const ARROW_PREV = <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const ARROW_NEXT = <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const PLUS = <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>;

// Photo card with the text inside it, over a dark overlay (same look as the solution cards of the live site). CSS puts the role above the name; reading order stays name first.
function ExpertCard({ e, onOpen }) {
  return (
    <li className="te-card">
      <div className="te-card__photo">
        <Img src={e.photo} alt="" loading="lazy" />
        <div className="te-card__info">
          <p className="te-card__name">{e.name}</p>
          <p className="te-card__role">{e.role}</p>
          <p className="te-card__creds">{e.creds}</p>
        </div>
        <button type="button" className="te-card__open" aria-label={`About ${e.name}`} aria-haspopup="dialog" onClick={(ev) => onOpen(e, ev.currentTarget)}>
          <span className="te-card__plus">{PLUS}</span>
        </button>
      </div>
    </li>
  );
}

// What the panel shows about one person. It lives inside FdInfoModal, which is portaled on <body>, so its styles are scoped to #fd-info-modal.te-sheet.
function ExpertDetails({ e }) {
  return (
    <div className="te-sheet__layout">
      <div className="te-sheet__photo"><Img src={e.photo} alt={e.name} draggable={false} /></div>
      <div className="te-sheet__text">
        <p className="te-sheet__role">{e.role}</p>
        <h3 className="te-sheet__name">{e.name}</h3>
        <p className="te-sheet__creds">{e.creds}</p>
        <p className="te-sheet__details">{e.details}</p>
      </div>
    </div>
  );
}

// Same behavior as the product carousel of the Home: round arrows, dots, scroll by one page. State only changes when a value really changes.
function useCarouselNav(trackRef) {
  const [nav, setNav] = useState({ prev: true, next: false, dots: 0, active: 0 });
  const gapOf = (t) => parseFloat(getComputedStyle(t).columnGap) || 0; // the gap differs per screen size
  const update = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const page = t.clientWidth + gapOf(t);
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
  const goTo = (i) => { const t = trackRef.current; t.scrollTo({ left: Math.max(0, Math.min(i * (t.clientWidth + gapOf(t)), t.scrollWidth - t.clientWidth)), behavior: 'smooth' }); };
  const scrollBy = (dir) => { const t = trackRef.current; goTo(Math.round(t.scrollLeft / (t.clientWidth + gapOf(t))) + dir); }; // by page index, so two quick clicks never land between pages
  return { nav, scrollBy, goTo };
}

export default function TrustedExperts() {
  const trackRef = useRef(null);
  const { nav, scrollBy, goTo } = useCarouselNav(trackRef);
  const [person, setPerson] = useState(null);
  const opener = useRef(null);
  const openPerson = (e, button) => { opener.current = button; setPerson(e); };
  const closePerson = useCallback(() => { setPerson(null); opener.current?.focus({ preventScroll: true }); }, []);
  return (
    <section className="te" aria-labelledby="te-title">
      <div className="te__wrap">
        <div className="te__head">
          <h2 id="te-title" className="te__title">Experts Who Stand Behind <strong>First Day</strong></h2>
          <p className="te__sub">Harvard and Yale scientists guide our formulas. Partner experts share them.</p>
        </div>
        <ul className="te__track" ref={trackRef} aria-label="Experts who stand behind First Day">
          {SCIENTISTS.map((e) => <ExpertCard key={e.id} e={e} onOpen={openPerson} />)}
          {PARTNERS.map((e) => <ExpertCard key={e.id} e={e} onOpen={openPerson} />)}
        </ul>
        <div className="te__nav" aria-label="Carousel navigation">
          <button type="button" className={`te__arrow${nav.prev ? ' disabled' : ''}`} aria-label="View previous experts" aria-disabled={nav.prev} onClick={() => scrollBy(-1)}>{ARROW_PREV}</button>
          <div className="te__dots" aria-hidden="true">
            {Array.from({ length: nav.dots }, (_, i) => <span key={i} className={`te__dot${i === nav.active ? ' active' : ''}`} onClick={() => goTo(i)} />)}
          </div>
          <button type="button" className={`te__arrow${nav.next ? ' disabled' : ''}`} aria-label="View next experts" aria-disabled={nav.next} onClick={() => scrollBy(1)}>{ARROW_NEXT}</button>
        </div>
      </div>
      <FdInfoModal className="te-sheet" motion="soft" dragToClose open={!!person} onClose={closePerson} product={person ? { title: person.name } : null}>
        {person && <ExpertDetails e={person} />}
      </FdInfoModal>
    </section>
  );
}
