import { useState, type ChangeEvent } from 'react';
import { RadioGroup } from '../../../components';
import { backPiece, defaultMeasures, frontPiece, measureFields, sleevePiece, type Measures } from './draft';
import './cut.css';

const sections = [
  { id: 'draft', cm: 0, label: 'Draft' },
  { id: 'patterns', cm: 30, label: 'Patterns' },
  { id: 'fittings', cm: 60, label: 'Fittings' },
  { id: 'reading', cm: 90, label: 'Reading a piece' },
  { id: 'method', cm: 120, label: 'Method' },
];

const patterns = [
  { no: '01', name: 'The Unfixed Coat', text: 'Dropped shoulder, overlap that crosses centre front, hem that dips toward it.', pieces: 7, flat: 'M38 8 L62 8 L86 22 L96 92 L80 94 L74 46 L72 112 Q40 106 22 116 L26 46 L20 94 L4 92 L14 22 Z M38 8 L50 24 L44 112' },
  { no: '02', name: 'The Long Way', text: 'Trousers cut to the floor and past it. Roll them, or let them pool.', pieces: 5, flat: 'M24 6 L76 6 L84 116 L58 116 L50 40 L42 116 L16 116 Z M24 14 L76 14' },
  { no: '03', name: 'Left of Centre', text: 'A shirt whose placket has wandered. Buttons follow it.', pieces: 9, flat: 'M36 8 L64 8 L88 20 L96 64 L82 66 L76 36 L76 104 L24 104 L24 36 L18 66 L4 64 L12 20 Z M40 10 L40 104 M44 30 h0 M44 50 h0 M44 70 h0 M44 90 h0' },
  { no: '04', name: 'Neither', text: 'Too long for a shirt, too sure for a dress. A trapezoid with an opinion.', pieces: 4, flat: 'M38 6 L62 6 L74 16 L92 112 Q60 104 30 116 L8 108 L26 16 Z M50 6 L50 20' },
];

const people = [
  { id: 'ari', name: 'Ari', note: 'Cellist, Footscray', m: { chest: 84, shoulder: 38, length: 112, sleeve: 60 }, quote: 'Long enough to hide the cello case. Or me, after a bad rehearsal.' },
  { id: 'june', name: 'June', note: 'Retired tram driver, Coburg', m: { chest: 114, shoulder: 46, length: 78, sleeve: 57 }, quote: 'Forty years in a uniform. This is the first coat that asked what I wanted.' },
  { id: 'tomas', name: 'Tomás', note: 'Line cook, Collingwood', m: { chest: 104, shoulder: 51, length: 95, sleeve: 67 }, quote: 'Sleeves long enough to pull over my hands when the walk-in is cold.' },
  { id: 'mo', name: 'Mo', note: 'Skater, St Kilda', m: { chest: 90, shoulder: 42, length: 126, sleeve: 72 }, quote: 'It drags a bit. That is the point.' },
];

const marks = [
  { key: 'grain', label: 'Grainline', text: 'Lay this arrow parallel to the selvedge. The cloth hangs straight down the body, whichever body it is.' },
  { key: 'notch', label: 'Notches', text: 'Small cuts that tell two pieces where to meet. The only rule the pattern insists on.' },
  { key: 'overlap', label: 'Off-centre overlap', text: 'The front crosses centre by 14% of your chest, so the fastening sits where the coat decides, not where convention does.' },
  { key: 'hem', label: 'Dipped hem', text: 'The hem drops 5 cm toward the overlap. Walk, and it swings first.' },
];

const steps = [
  'Ignore the size chart. It was measured on somebody else.',
  'Measure yourself standing the way you actually stand.',
  'Add ease for the things you carry: a cello, a grudge, a good idea.',
  'Cut on the grain. Wear against it.',
  'Press seams open. Leave the person inside closed only if they choose.',
  'Alter freely. A pattern is a starting point, never a verdict.',
];

/** The three pattern pieces, drafted live in centimetres. Fixed viewBox, so pieces visibly grow and shrink. */
function Draft({ m, label }: { m: Measures; label: string }) {
  const front = frontPiece(m);
  const back = backPiece(m);
  const sleeve = sleevePiece(m);
  return (
    <svg className="ct-draft" viewBox="0 -10 215 160" role="img" aria-label={label}>
      <defs>
        <marker id="ct-arrow" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L6 3 L0 6 Z" /></marker>
      </defs>
      <g transform="translate(28 0)">
        <line className="ct-dim" x1={front.left - 5} y1="0" x2={front.left - 5} y2={m.length} markerStart="url(#ct-arrow)" markerEnd="url(#ct-arrow)" />
        <text className="ct-dim-text" transform={`translate(${front.left - 7} ${m.length / 2}) rotate(-90)`}>{m.length} cm</text>
        <path className="ct-piece" d={front.d} pathLength={1} />
        <line className="ct-grain" x1={front.width / 3 - 10} y1="22" x2={front.width / 3 - 10} y2={m.length - 16} markerStart="url(#ct-arrow)" markerEnd="url(#ct-arrow)" />
        <text className="ct-label" x={front.left + 4} y={m.length - 6}>FRONT · CUT 2</text>
      </g>
      <g transform="translate(108 0)">
        <path className="ct-piece" d={back.d} pathLength={1} />
        <line className="ct-fold" x1="0" y1="2" x2="0" y2={m.length} />
        <line className="ct-grain" x1={back.width / 2} y1="20" x2={back.width / 2} y2={m.length - 16} markerStart="url(#ct-arrow)" markerEnd="url(#ct-arrow)" />
        <text className="ct-label" x="3" y={m.length - 6}>BACK · ON FOLD</text>
      </g>
      <g transform="translate(170 0)">
        <path className="ct-piece" d={sleeve.d} pathLength={1} />
        <line className="ct-grain" x1={sleeve.width / 2} y1="14" x2={sleeve.width / 2} y2={m.sleeve - 10} markerStart="url(#ct-arrow)" markerEnd="url(#ct-arrow)" />
        <text className="ct-label" x="2" y={m.sleeve + 6}>SLEEVE · CUT 2</text>
      </g>
    </svg>
  );
}

export function CutToYou() {
  const [m, setM] = useState<Measures>(defaultMeasures);
  const [person, setPerson] = useState('ari');
  const [mark, setMark] = useState('overlap');
  const chosen = people.find(p => p.id === person) ?? people[0];
  const front = frontPiece(m);

  const onFitting = (event: ChangeEvent<HTMLFieldSetElement>) => {
    const target = event.target as unknown as HTMLInputElement;
    if (target.name === 'ct-person') setPerson(target.value);
  };

  return (
    <div className="ct" id="top">
      <a className="ct-skip" href="#draft">Skip to the draft</a>
      <header className="ct-tape">
        <a href="#top" className="ct-mark">Uncommon Form</a>
        <nav aria-label="Sections">
          <ol>{sections.map(s => <li key={s.id} style={{ ['--cm' as string]: s.cm }}><a href={`#${s.id}`}><span aria-hidden="true">{s.cm}</span>{s.label}</a></li>)}</ol>
        </nav>
      </header>

      <main>
        <section id="draft" className="ct-hero" aria-labelledby="ct-title">
          <div className="ct-hero-copy">
            <p className="ct-kicker">Melbourne · Patterns for one</p>
            <h1 id="ct-title">This coat has no size. <span>It has you.</span></h1>
            <p className="ct-statement">Wear what you are. Not what you’re told.</p>
            <form className="ct-sliders" aria-label="Your measurements" onSubmit={e => e.preventDefault()}>
              {measureFields.map(f => (
                <div key={f.key} className="ct-slider">
                  <label htmlFor={`ct-${f.key}`}>{f.label}</label>
                  <output htmlFor={`ct-${f.key}`}>{m[f.key]}<small> cm</small></output>
                  <input id={`ct-${f.key}`} type="range" min={f.min} max={f.max} step="1" value={m[f.key]} onChange={e => setM(prev => ({ ...prev, [f.key]: Number(e.target.value) }))} />
                </div>
              ))}
              <button type="button" className="ct-reset" onClick={() => setM(defaultMeasures)}>Reset to the sample</button>
            </form>
          </div>
          <figure className="ct-table">
            <Draft m={m} label={`Coat pattern drafted for chest ${m.chest} cm, shoulder ${m.shoulder} cm, length ${m.length} cm and sleeve ${m.sleeve} cm. Front, back and sleeve pieces.`} />
            <figcaption>Pattern No. 01, The Unfixed Coat. Drafted live, to the centimetre. Seam allowance 1.5 cm not shown.</figcaption>
          </figure>
        </section>

        <section id="patterns" className="ct-patterns" aria-labelledby="ct-patterns-title">
          <div className="ct-section-head">
            <p className="ct-kicker">Collection 01 · Four envelopes</p>
            <h2 id="ct-patterns-title">One size. Yours.</h2>
          </div>
          <ul className="ct-envelopes">
            {patterns.map(p => (
              <li key={p.no} className="ct-envelope">
                <span className="ct-env-no">{p.no}</span>
                <svg viewBox="0 0 100 120" aria-hidden="true"><path d={p.flat} /></svg>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <p className="ct-env-meta">Pieces {p.pieces} · Sizes 1 (yours)</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="fittings" className="ct-fittings" aria-labelledby="ct-fittings-title">
          <div className="ct-section-head">
            <p className="ct-kicker">Lookbook · Four fittings</p>
            <h2 id="ct-fittings-title">Same coat. Four bodies.</h2>
            <p>A tailor’s grading nest usually stacks standard sizes. Ours stacks people.</p>
          </div>
          <svg className="ct-nest" viewBox="-24 -4 104 140" role="img" aria-label={`Front pattern pieces for four people overlaid. ${chosen.name} is highlighted.`}>
            {people.map(p => <path key={p.id} d={frontPiece(p.m).d} data-active={p.id === person} />)}
          </svg>
          <div className="ct-fitting-panel">
            <RadioGroup legend="Choose a fitting" name="ct-person" defaultValue="ari" options={people.map(p => ({ value: p.id, label: `${p.name} — ${p.note}` }))} onChange={onFitting} />
            <blockquote aria-live="polite">
              <p>“{chosen.quote}”</p>
              <footer>{chosen.name}. Chest {chosen.m.chest}, shoulder {chosen.m.shoulder}, length {chosen.m.length}, sleeve {chosen.m.sleeve}.</footer>
            </blockquote>
            <a className="ct-try" href="#draft" onClick={() => setM(chosen.m)}>Draft {chosen.name}’s coat above ↑</a>
          </div>
        </section>

        <section id="reading" className="ct-reading" aria-labelledby="ct-reading-title">
          <div className="ct-section-head">
            <p className="ct-kicker">Garment · Front piece, drafted for you</p>
            <h2 id="ct-reading-title">How to read a piece</h2>
          </div>
          <svg className="ct-piece-large" viewBox={`${front.left - 6} -6 ${front.width + 14} ${front.height + 14}`} role="img" aria-label={`Front piece. Highlighted: ${marks.find(x => x.key === mark)?.label}.`} data-mark={mark}>
            <path className="ct-piece" d={front.d} />
            <g data-key="grain"><line x1={front.width / 3 - 10} y1="22" x2={front.width / 3 - 10} y2={m.length - 16} /></g>
            <g data-key="notch"><line x1={front.points.half - 1} y1={front.points.arm - 1} x2={front.points.half + 2} y2={front.points.arm - 2} /><line x1={front.points.shoulderX - 0.5} y1="5.5" x2={front.points.shoulderX - 1} y2="8" /></g>
            <g data-key="overlap"><line x1="0" y1={front.points.neckD} x2="0" y2={m.length + 1} strokeDasharray="1.5 1" /><line x1={-front.points.overlap} y1={m.length / 2} x2="0" y2={m.length / 2} /></g>
            <g data-key="hem"><path d={`M${front.points.half + front.points.flare} ${m.length} Q${front.points.half * 0.4} ${m.length + 1} ${-front.points.overlap} ${m.length + 5}`} /></g>
          </svg>
          <div className="ct-legend">
            <div role="group" aria-label="Pattern markings">
              {marks.map((x, i) => <button key={x.key} type="button" aria-pressed={mark === x.key} onClick={() => setMark(x.key)}><span aria-hidden="true">{String.fromCharCode(65 + i)}</span>{x.label}</button>)}
            </div>
            <p aria-live="polite">{marks.find(x => x.key === mark)?.text}</p>
          </div>
        </section>

        <section id="method" className="ct-method" aria-labelledby="ct-method-title">
          <h2 id="ct-method-title">Method</h2>
          <p className="ct-method-intro">Instructions included in every envelope.</p>
          <ol>{steps.map(s => <li key={s}>{s}</li>)}</ol>
        </section>
      </main>

      <footer className="ct-selvedge">
        <p aria-hidden="true" className="ct-selvedge-print">{'UNCOMMON FORM · MELBOURNE · CUT TO YOU · '.repeat(8)}</p>
        <p>Uncommon Form is a fictional label. Patterns are illustrative and not tested for construction.</p>
      </footer>
    </div>
  );
}
