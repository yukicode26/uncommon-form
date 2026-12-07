import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Dialog } from '../../../components';
import { byId, figures } from './figures';
import './lamplight.css';

const acts = [
  { id: 'prologue', label: 'Prologue', title: 'The lamp is yours' },
  { id: 'company', label: 'Act I', title: 'The Company' },
  { id: 'tableaux', label: 'Act II', title: 'Tableaux' },
  { id: 'lamp', label: 'Act III', title: 'Under the Lamp' },
  { id: 'monologue', label: 'Epilogue', title: 'Monologue' },
];

// Each tableau places members of the company on the stage; x is a percentage of the stage width.
const scenes = [
  { direction: 'Enter, alone, wearing nothing they were told to.', cast: [{ id: 'collar', x: 50, s: 1.15 }] },
  { direction: 'Two strangers notice they are both out of step.', cast: [{ id: 'cape', x: 34, s: 1 }, { id: 'balloon', x: 64, s: 0.95 }] },
  { direction: 'A queue forms. Nobody in it matches.', cast: [{ id: 'neither', x: 18, s: 0.8 }, { id: 'cocoon', x: 38, s: 0.85 }, { id: 'collar', x: 58, s: 0.9 }, { id: 'cape', x: 80, s: 0.8 }] },
  { direction: 'The tallest shadow belongs to the smallest person.', cast: [{ id: 'balloon', x: 46, s: 0.6 }] },
  { direction: 'Everyone, at once. Lights up.', cast: figures.map((f, i) => ({ id: f.id, x: 14 + i * 18, s: 0.82 })) },
];

const details = [
  { id: 'shoulder', label: 'The missing shoulder', x: 50, y: 17, text: 'There is no shoulder seam. The cloth rolls from neck to arm in one curve, so the coat never squares you off.' },
  { id: 'quilt', label: 'Quilted wool', x: 46, y: 46, text: 'Diamond quilting holds the volume without padding. It moves like breath, not armour.' },
  { id: 'hem', label: 'The closing hem', x: 52, y: 74, text: 'The hem turns back in toward the legs. From a distance it reads as a seed, a stone, a held breath.' },
];

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A silhouette plus the shadow it throws on the back wall. --dx is the figure's horizontal distance from the lamp. */
function Player({ id, x, scale = 1, lamp, className = '' }: { id: string; x: number; scale?: number; lamp: number; className?: string }) {
  const f = byId(id);
  return (
    <div className={`lp-player ${className}`} style={{ left: `${x}%`, '--s': scale, '--dx': x - lamp } as CSSProperties} aria-hidden="true">
      <svg className="lp-shadow" viewBox="0 0 100 260"><path d={f.d} /></svg>
      <svg className="lp-body" viewBox="0 0 100 260"><path d={f.d} /></svg>
    </div>
  );
}

export function Lamplight() {
  const [lamp, setLamp] = useState(38);
  const [cast, setCast] = useState('cocoon');
  const [scene, setScene] = useState(0);
  const [curtain, setCurtain] = useState(false);
  const [spot, setSpot] = useState(details[0]);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const followLamp = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setLamp(Math.round(Math.min(100, Math.max(0, ((event.clientX - box.left) / box.width) * 100))));
  };

  // Curtains close, the scene changes behind them, then they open. Reduced motion swaps at once.
  const changeScene = (step: number) => {
    const next = (scene + step + scenes.length) % scenes.length;
    if (reducedMotion()) { setScene(next); return; }
    setCurtain(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { setScene(next); setCurtain(false); }, 520);
  };

  const followSpot = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setSpot(prev => ({ ...prev, x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100 }));
  };

  const selected = byId(cast);
  const castIndex = figures.findIndex(f => f.id === cast);

  return (
    <div className="lp" id="top" data-theme="dark">
      <a className="lp-skip" href="#company">Skip to the company</a>
      <header className="lp-header">
        <a href="#top" className="lp-mark">Uncommon Form</a>
        <p>A wardrobe in five scenes · Melbourne</p>
        <Dialog triggerLabel="Programme" title="Programme" description="Uncommon Form presents a wardrobe in five scenes." dismissOnOutsideClick>
          {close => (
            <ol className="lp-programme">
              {acts.map(a => <li key={a.id}><a href={`#${a.id}`} onClick={close}><span>{a.label}</span>{a.title}</a></li>)}
            </ol>
          )}
        </Dialog>
      </header>

      <main>
        <section id="prologue" className="lp-stage lp-hero" style={{ '--lamp': lamp } as CSSProperties} onPointerMove={followLamp} aria-labelledby="lp-title">
          <h1 id="lp-title" className="lp-title">Uncommon <em>Form</em></h1>
          <Player id="cocoon" x={26} lamp={lamp} />
          <Player id="cape" x={50} lamp={lamp} scale={1.05} />
          <Player id="collar" x={74} lamp={lamp} />
          <span className="lp-bulb" aria-hidden="true" />
          <div className="lp-console">
            <label htmlFor="lp-lamp">Lamp</label>
            <input id="lp-lamp" type="range" min="0" max="100" value={lamp} onChange={e => setLamp(Number(e.target.value))} aria-describedby="lp-lamp-hint" />
            <p id="lp-lamp-hint">Move across the stage, or slide the fader. The shadows are the collection.</p>
          </div>
          <p className="lp-statement">Wear what you are.<br />Not what you’re told.</p>
        </section>

        <section id="company" className="lp-act lp-company" aria-labelledby="lp-company-title">
          <p className="lp-act-no">Act I</p>
          <h2 id="lp-company-title">The Company</h2>
          <div className="lp-row" style={{ '--spot': `${10 + castIndex * 20}%` } as CSSProperties}>
            {figures.map(f => (
              <button key={f.id} type="button" className="lp-cast" aria-pressed={cast === f.id} onClick={() => setCast(f.id)}>
                <svg viewBox="0 0 100 260" aria-hidden="true"><path d={f.d} /></svg>
                <span>{f.name}</span>
              </button>
            ))}
          </div>
          <p className="lp-caption" aria-live="polite"><strong>{selected.name}.</strong> {selected.line}</p>
        </section>

        <section id="tableaux" className="lp-act lp-tableaux" aria-labelledby="lp-tableaux-title">
          <p className="lp-act-no">Act II</p>
          <h2 id="lp-tableaux-title">Tableaux</h2>
          <div className="lp-stage lp-small-stage" style={{ '--lamp': 50 } as CSSProperties} data-curtain={curtain}>
            {scenes[scene].cast.map((c, i) => <Player key={`${scene}-${i}`} id={c.id} x={c.x} scale={c.s} lamp={50} />)}
            <span className="lp-curtain lp-curtain-left" aria-hidden="true" />
            <span className="lp-curtain lp-curtain-right" aria-hidden="true" />
          </div>
          <div className="lp-scene-bar">
            <button type="button" onClick={() => changeScene(-1)}>Previous scene</button>
            <p aria-live="polite"><span>Scene {['i', 'ii', 'iii', 'iv', 'v'][scene]} of v.</span> <em>{scenes[scene].direction}</em></p>
            <button type="button" onClick={() => changeScene(1)}>Next scene</button>
          </div>
        </section>

        <section id="lamp" className="lp-act lp-under" aria-labelledby="lp-under-title">
          <div className="lp-under-copy">
            <p className="lp-act-no">Act III</p>
            <h2 id="lp-under-title">Under the Lamp</h2>
            <p>The Cocoon, up close. Everything else stays in the dark.</p>
            <div className="lp-details" role="group" aria-label="Point the lamp at">
              {details.map(d => <button key={d.id} type="button" aria-pressed={spot.id === d.id} onClick={() => setSpot(d)}>{d.label}</button>)}
            </div>
            <p className="lp-detail-text" aria-live="polite">{spot.text}</p>
          </div>
          <div className="lp-specimen" onPointerMove={followSpot} style={{ '--x': `${spot.x}%`, '--y': `${spot.y}%` } as CSSProperties}>
            <svg viewBox="0 0 100 260" role="img" aria-label="The Cocoon coat, a rounded quilted silhouette, lit by a narrow spotlight.">
              <defs>
                <pattern id="lp-quilt" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="8" height="8" fill="#6b5f52" />
                  <path d="M0 0 H8 M0 0 V8" stroke="#2b241e" strokeWidth=".8" />
                  <circle cx="4" cy="4" r=".5" fill="#a89a88" />
                </pattern>
              </defs>
              <path d={byId('cocoon').d} fill="#15120f" />
              <path className="lp-lit" d={byId('cocoon').d} fill="url(#lp-quilt)" />
            </svg>
          </div>
        </section>

        <section id="monologue" className="lp-act lp-monologue" aria-labelledby="lp-mono-title">
          <h2 id="lp-mono-title" className="lp-act-no">Epilogue · Monologue</h2>
          <p>I was handed a costume at birth.</p>
          <p>I have been taking it in and letting it out ever since.</p>
          <p>Tonight I wear what I am.</p>
          <p><em>Not what I’m told.</em></p>
        </section>
      </main>

      <footer className="lp-curtain-call">
        <p className="lp-call-title">Curtain.</p>
        <dl>
          <div><dt>Wardrobe</dt><dd>Uncommon Form, Melbourne</dd></div>
          <div><dt>Lighting</dt><dd>You</dd></div>
          <div><dt>Seating</dt><dd>Unassigned</dd></div>
        </dl>
        <nav aria-label="Acts"><ol>{acts.map(a => <li key={a.id}><a href={`#${a.id}`}>{a.label}</a></li>)}</ol></nav>
        <p className="lp-fine">A fictional label. Silhouettes are drawn illustrations standing in for photography.</p>
      </footer>
    </div>
  );
}
