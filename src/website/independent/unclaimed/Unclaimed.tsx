import { useState } from 'react';
import { Tabs } from '../../../components';
import './unclaimed.css';

type Weave = 'felt' | 'twill' | 'stripe' | 'check' | 'canvas';

const items: readonly { no: string; short: string; item: string; found: string; date: string; condition: string; weave: Weave }[] = [
  { no: '0412', short: 'Coat', item: 'Coat, charcoal felt. One sleeve longer than the other, on purpose.', found: 'Route 86 tram, Smith Street', date: '02.12.26', condition: 'Worn in the right places.', weave: 'felt' },
  { no: '0419', short: 'Trousers', item: 'Trousers, cream drill. Hem let down three times, by three different hands.', found: 'Flinders Street Station, platform 10', date: '03.12.26', condition: 'Knees remember somebody.', weave: 'twill' },
  { no: '0423', short: 'Shirt', item: 'Shirt, blue stripe. Buttoned on the side nobody told it to.', found: 'State Library, Domed Reading Room', date: '04.12.26', condition: 'Ink on the left cuff.', weave: 'stripe' },
  { no: '0431', short: 'Undetermined', item: 'A long wool rectangle. Scarf, skirt or shawl. Staff could not agree.', found: 'Queen Victoria Market, shed F', date: '05.12.26', condition: 'Smells faintly of oranges.', weave: 'check' },
  { no: '0437', short: 'Jacket', item: 'Jacket, mustard canvas. Eleven pockets, none where expected.', found: 'St Kilda Pier, end bench', date: '06.12.26', condition: 'Sand in pocket seven.', weave: 'canvas' },
];

const claimants = [
  { id: 'priya', name: 'Priya', note: 'Architect, Brunswick', item: '0423', words: 'I wear it inside out. The seams are the interesting part.' },
  { id: 'les', name: 'Les', note: 'Retired, Footscray', item: '0412', words: 'The long sleeve covers the watch I never wanted to look at.' },
  { id: 'kai', name: 'Kai', note: 'Student, Carlton', item: '0431', words: 'Monday it is a skirt. Thursday it is a cape. Nobody gets a vote.' },
  { id: 'dot', name: 'Dot', note: 'Painter, Northcote', item: '0437', words: 'Pocket seven is for brushes. Pocket eleven is a secret.' },
];

const zooms = [
  { level: 1, label: 'Whole', note: 'Charcoal felt, pressed rather than woven. No grain to follow, so the coat can be cut in any direction.' },
  { level: 4, label: '×4', note: 'Running stitches in undyed cotton cross the elbow. A previous owner mended it in plain sight.' },
  { level: 12, label: '×12', note: 'Each stitch is 4 mm, uneven by design. Repairs are kept and continued, never hidden.' },
];

/** Procedural fabric. Scale is in pattern units, so zooming enlarges the weave instead of blurring a bitmap. */
function Swatch({ weave, zoom = 1, id, mended = false }: { weave: Weave; zoom?: number; id: string; mended?: boolean }) {
  const t = `scale(${zoom})`;
  return (
    <svg className="uc-swatch" viewBox="0 0 100 100" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <filter id={`${id}-grain`}><feTurbulence type="fractalNoise" baseFrequency={0.9 / zoom} numOctaves="3" seed="4" /><feColorMatrix values="0 0 0 0 .14  0 0 0 0 .13  0 0 0 0 .12  0 0 0 .55 0" /><feComposite in2="SourceGraphic" operator="in" /></filter>
        <pattern id={`${id}-p`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform={t}>
          {weave === 'felt' && <rect width="6" height="6" fill="#3a3835" />}
          {weave === 'twill' && <><rect width="6" height="6" fill="#e7dcc1" /><path d="M-1 1 L1 -1 M0 6 L6 0 M5 7 L7 5" stroke="#c9bb98" strokeWidth="1.2" /></>}
          {weave === 'stripe' && <><rect width="6" height="6" fill="#f2efe6" /><rect width="1.6" height="6" fill="#3c5ea8" /><rect x="3.4" width=".5" height="6" fill="#3c5ea8" /></>}
          {weave === 'check' && <><rect width="6" height="6" fill="#d8c9a3" /><rect width="6" height="2.2" fill="#8a2f2a" opacity=".7" /><rect width="2.2" height="6" fill="#8a2f2a" opacity=".55" /><rect x="4" width=".4" height="6" fill="#26472f" /></>}
          {weave === 'canvas' && <><rect width="6" height="6" fill="#c99a2e" /><path d="M0 1.5 H6 M0 4.5 H6" stroke="#a87c1d" strokeWidth="1" /><path d="M1.5 0 V6 M4.5 0 V6" stroke="#dcb04a" strokeWidth=".8" /></>}
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#${id}-p)`} />
      <rect width="100" height="100" fill="#fff" filter={`url(#${id}-grain)`} />
      {mended && (
        <g transform={`translate(50 50) scale(${zoom}) translate(-50 -50)`} className="uc-mend">
          <path d="M30 40 H70 M30 46 H70 M30 52 H70 M30 58 H70" strokeDasharray="4 2.4" />
          <path d="M36 34 V64 M50 34 V64 M64 34 V64" strokeDasharray="4 2.4" />
        </g>
      )}
    </svg>
  );
}

export function Unclaimed() {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [zoom, setZoom] = useState(zooms[0]);

  return (
    <div className="uc" id="top">
      <a className="uc-skip" href="#drawer">Skip to the drawer</a>
      <header className="uc-cabinet">
        <a href="#top" className="uc-mark">Uncommon Form<span>Lost Property Office · Melbourne</span></a>
        <nav aria-label="Cabinet">
          <ul>
            {[['ledger', 'Ledger'], ['drawer', 'Items'], ['claimants', 'Claimants'], ['report', 'Report'], ['letter', 'Letter']].map(([id, label]) => (
              <li key={id}><a href={`#${id}`}><span className="uc-holder">{label}</span></a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section id="ledger" className="uc-ledger" aria-labelledby="uc-title">
          <div className="uc-ledger-head">
            <p className="uc-label">Collection 01 · Intake ledger</p>
            <h1 id="uc-title">Everything here belonged to someone.<br /><span>It could be you.</span></h1>
            <p className="uc-intro">Each piece in Collection 01 arrives as if somebody had already lived in it. Mended, altered, worn their own way. Nothing is claimed until it fits who you are.</p>
          </div>
          <div className="uc-stamp" aria-hidden="true"><span>Uncommon Form</span><strong>Not what you’re told</strong><span>Melbourne · 2026</span></div>
          <p className="uc-statement">Wear what you are. Not what you’re told.</p>
          <table className="uc-table">
            <caption>Received this week</caption>
            <thead><tr><th scope="col">Date</th><th scope="col">No.</th><th scope="col">Item</th><th scope="col">Found</th></tr></thead>
            <tbody>{items.map(i => <tr key={i.no}><td>{i.date}</td><td>{i.no}</td><td>{i.short}</td><td>{i.found}</td></tr>)}</tbody>
          </table>
        </section>

        <section id="drawer" className="uc-drawer" aria-labelledby="uc-drawer-title">
          <div className="uc-drawer-head">
            <p className="uc-label">Drawer 4 · Unclaimed</p>
            <h2 id="uc-drawer-title">The Items</h2>
          </div>
          <div className="uc-cards">
            <Tabs label="Catalogue cards" items={items.map(i => ({
              id: i.no,
              label: i.no,
              content: (
                <article className="uc-card" aria-label={`Item ${i.no}`}>
                  <div className="uc-card-swatch"><Swatch weave={i.weave} id={`sw-${i.no}`} /></div>
                  <dl>
                    <div><dt>No.</dt><dd className="uc-big">{i.no}</dd></div>
                    <div><dt>Item</dt><dd>{i.item}</dd></div>
                    <div><dt>Found</dt><dd>{i.found}</dd></div>
                    <div><dt>Received</dt><dd>{i.date}</dd></div>
                    <div><dt>Condition</dt><dd>{i.condition}</dd></div>
                  </dl>
                  <span className="uc-card-stamp" aria-hidden="true">Unclaimed</span>
                </article>
              ),
            }))} />
          </div>
        </section>

        <section id="claimants" className="uc-claimants" aria-labelledby="uc-claimants-title">
          <p className="uc-label">Lookbook · Claim forms received</p>
          <h2 id="uc-claimants-title">Claimants</h2>
          <ul className="uc-tags">
            {claimants.map((c, n) => {
              const back = !!flipped[c.id];
              return (
                <li key={c.id} className="uc-tag-wrap" style={{ ['--tilt' as string]: `${[-4, 3, -2, 5][n]}deg` }}>
                  <div className="uc-tag" data-flipped={back}>
                    <div className="uc-tag-face uc-tag-front" inert={back}>
                      <span className="uc-label">Claimant 0{n + 1}</span>
                      <strong>{c.name}</strong>
                      <span>{c.note}</span>
                      <span className="uc-tag-item">Item {c.item}</span>
                    </div>
                    <div className="uc-tag-face uc-tag-back" inert={!back}>
                      <p>“{c.words}”</p>
                    </div>
                  </div>
                  <button type="button" aria-pressed={back} onClick={() => setFlipped(f => ({ ...f, [c.id]: !back }))}>Turn {c.name}’s tag</button>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="report" className="uc-report" aria-labelledby="uc-report-title">
          <div className="uc-report-form">
            <p className="uc-label">Conservation report · Item 0412</p>
            <h2 id="uc-report-title">The Coat, examined</h2>
            <dl>
              <div><dt>Object</dt><dd>Coat, felted wool, charcoal</dd></div>
              <div><dt>Cut</dt><dd>Dropped shoulder; left sleeve 6 cm longer</dd></div>
              <div><dt>Repairs</dt><dd>Visible running stitch, elbow and hem</dd></div>
              <div><dt>Verdict</dt><dd>Fit for a new owner. Alter freely.</dd></div>
            </dl>
          </div>
          <div className="uc-loupe">
            <div className="uc-loupe-lens"><Swatch weave="felt" zoom={zoom.level} id="loupe" mended /></div>
            <div className="uc-zoom" role="group" aria-label="Magnification">
              {zooms.map(z => <button key={z.level} type="button" aria-pressed={zoom.level === z.level} onClick={() => setZoom(z)}>{z.label}</button>)}
            </div>
            <p aria-live="polite">{zoom.note}</p>
          </div>
        </section>

        <section id="letter" className="uc-letter" aria-labelledby="uc-letter-title">
          <div className="uc-paper">
            <h2 id="uc-letter-title">To whoever finds this,</h2>
            <p>You did not lose anything. You were handed a shape and told it was yours: a size, a section of the shop, a way to stand.</p>
            <p>We make clothes that arrive already a little lived in, so you never have to wear them the way they came.</p>
            <p>Take it in. Let it out. Wear it backwards on a Thursday. Wear what you are. Not what you’re told.</p>
            <p className="uc-sign">Uncommon Form</p>
            <span className="uc-received" aria-hidden="true">Received</span>
          </div>
        </section>
      </main>

      <footer className="uc-ticket">
        <p className="uc-ticket-no">No. 000001</p>
        <p>Keep this ticket to claim yourself.</p>
        <p className="uc-fine">A fictional label. Fabrics are drawn swatches standing in for photography.</p>
      </footer>
    </div>
  );
}
