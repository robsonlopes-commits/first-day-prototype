// Trust row for the Stickers exploration: the same three items as the All-in-1 Bundle (purple line icons and short text on a #FAFAFA card).
const ICON = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' };
const TRUST = [
  { strong: '45-Day', label: 'Money Back Guarantee', icon: <svg {...ICON}><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" /><path d="M8.8 12.2l2.2 2.2 4.2-4.4" /></svg> },
  { strong: '1,000,000+', label: 'Happy Families', icon: <svg {...ICON}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.4A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg> },
  { strong: 'Secure', label: 'Checkout', icon: <svg {...ICON}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg> },
];

export default function StickerTrust() {
  return (
    <div className="usprow st-usp">
      {TRUST.map((t) => (<div key={t.label} className="usp"><span className="usp__icon" aria-hidden="true">{t.icon}</span><span className="usp__label"><strong>{t.strong}</strong> {t.label}</span></div>))}
    </div>
  );
}
