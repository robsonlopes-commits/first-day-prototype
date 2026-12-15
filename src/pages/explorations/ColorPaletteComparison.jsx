import { useState } from 'react';
import { GROUPS, DECISIONS } from '../../data/paletteComparison.js';
import './paletteComparison.css';

// EXPLORATION: the colors of the Design System file (Figma "Design System - First Day") next to the new brand guidelines palette (de/para), compared on 2026-12-15. A standalone page: no header, no footer,
// no storefront theme. Data and the reading of every row live in src/data/paletteComparison.js.
const rgbOf = (v) => {
  if (Array.isArray(v)) return v.slice(0, 3);
  const n = parseInt(v.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const css = (v) => (Array.isArray(v) ? `rgba(${v[0]}, ${v[1]}, ${v[2]}, ${v[3]})` : v);
const text = (v, label) => (label || (Array.isArray(v) ? `${v[0]}, ${v[1]}, ${v[2]} at ${Math.round(v[3] * 100)}%` : v));
const delta = (a, b) => {
  const [r1, g1, b1] = rgbOf(a); const [r2, g2, b2] = rgbOf(b);
  const d = Math.hypot(r1 - r2, g1 - g2, b1 - b2);
  return d < 12 ? 'slight' : d < 45 ? 'noticeable' : 'strong';
};

const STATUS = {
  change: { label: 'Changes', cls: 'is-change' },
  same: { label: 'No Change', cls: 'is-same' },
  keeps: { label: 'Keeps', cls: 'is-same' },
  new: { label: 'New', cls: 'is-new' },
  open: { label: 'To Decide', cls: 'is-open' },
};
// a row counts as a change when the value moves, is new, or has no match yet (a decision is open)
const isChange = (r) => r.status === 'change' || r.status === 'new' || r.status === 'open';

const Swatch = ({ value, label, side }) => (
  <div className={`pal-sw pal-sw--${side}`}>
    {value ? (
      <>
        <span className="pal-sw__chip" style={{ background: css(value) }} />
        <span className="pal-sw__hex">{text(value, label)}</span>
      </>
    ) : (
      <>
        <span className="pal-sw__chip pal-sw__chip--none" />
        <span className="pal-sw__hex pal-sw__hex--none">{side === 'from' ? 'Not in the DS' : 'No single match'}</span>
      </>
    )}
  </div>
);

const Row = ({ r }) => {
  const st = STATUS[r.status];
  const d = r.status === 'change' ? delta(r.from, r.to) : null;
  return (
    <li className={`pal-card ${st.cls}`}>
      <div className="pal-card__head">
        <span className="pal-card__name">{r.name}</span>
        <span className={`pal-chip ${st.cls}`}>{st.label}{d ? ` · ${d[0].toUpperCase()}${d.slice(1)}` : ''}</span>
      </div>
      <div className="pal-pair">
        <Swatch value={r.from} label={r.label} side="from" />
        <span className="pal-arrow" aria-hidden="true">→</span>
        <Swatch value={r.to} label={r.label} side="to" />
      </div>
      <div className="pal-card__foot">
        <span>{r.uses === '-' ? 'Used by components, not counted' : `${r.uses} uses in code`}</span>
      </div>
      {r.note ? <p className="pal-card__note">{r.note}</p> : null}
    </li>
  );
};

// one collapsible card: a title, a badge and a chevron on the right, the content below
const Collapsible = ({ id, title, badge, badgeCls, startOpen, children }) => {
  const [open, setOpen] = useState(startOpen);
  return (
    <section className="pal-cat">
      <h2 className="pal-cat__title">
        <button type="button" className="pal-cat__btn" aria-expanded={open} aria-controls={`pal-${id}`} onClick={() => setOpen((o) => !o)}>
          <span className="pal-cat__name">{title}</span>
          <span className={`pal-badge ${badgeCls}`}>{badge}</span>
          <span className="pal-chev" aria-hidden="true" />
        </button>
      </h2>
      {open ? <div id={`pal-${id}`}>{children}</div> : null}
    </section>
  );
};

// Off-Palette: a plain list (a value in the code, how often, what it becomes), kept apart from the de/para cards
const OffList = ({ rows }) => (
  <div className="pal-off">
    <div className="pal-off__head" aria-hidden="true"><span>In Code</span><span>Becomes</span><span>Uses</span><span>Note</span></div>
    <ul>
      {rows.map((r) => (
        <li key={r.name} className="pal-off__row">
          <span className="pal-off__code"><i style={{ background: css(r.from) }} /><b>{r.from}</b></span>
          <span className="pal-off__to">
            {r.to ? <><i style={{ background: css(r.to) }} /><b>{r.to}</b><em>{r.token}</em></> : <em>No token yet</em>}
          </span>
          <span className="pal-off__uses">{r.uses}</span>
          <span className="pal-off__note">{r.note}</span>
        </li>
      ))}
    </ul>
  </div>
);

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const Category = ({ g }) => {
  const off = g.kind === 'off';
  const n = off ? g.rows.length : g.rows.filter(isChange).length;
  const badge = off ? plural(n, 'Color', 'Colors') : n ? plural(n, 'Change', 'Changes') : 'No Changes';
  const badgeCls = off ? 'is-info' : n ? 'is-change' : 'is-same';
  return (
    <Collapsible id={g.key} title={g.title} badge={badge} badgeCls={badgeCls} startOpen={off || n > 0}>
      {off ? <OffList rows={g.rows} /> : <ul className="pal-grid">{g.rows.map((r) => <Row key={r.name} r={r} />)}</ul>}
    </Collapsible>
  );
};

export default function ColorPaletteComparison() {
  return (
    <div className="pal">
      <h1 className="pal-h1">Brand Color Changes</h1>
      <div className="pal-cats">
        {GROUPS.map((g) => <Category key={g.key} g={g} />)}
        <Collapsible id="decide" title="To Decide" badge={plural(DECISIONS.length, 'Item', 'Items')} badgeCls="is-open" startOpen>
          <ol className="pal-decide">
            {DECISIONS.map((d) => <li key={d.title}><strong>{d.title}</strong><p>{d.text}</p></li>)}
          </ol>
        </Collapsible>
      </div>
    </div>
  );
}
