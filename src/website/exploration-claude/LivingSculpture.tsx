import { useRef, useState, type KeyboardEvent } from 'react';
import { Accordion } from '../../components';
import { alts, brand, collection, frame, garment, looks, manifesto, colophon, nav } from './content';
import './living-sculpture.css';

const numerals = ['I', 'II', 'III', 'IV'];
// Which frame illustrates each collection piece, and how it is cropped.
const pieceFrames = [{ index: 2, position: '40% 30%' }, { index: 0, position: '50% 92%' }, { index: 1, position: '50% 45%' }];

/** Concept B. An exhibition catalogue: rooms instead of sections, works hung at different heights, wall labels and a slow lookbook walk. */
export function LivingSculpture() {
  const [look, setLook] = useState(0);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move between lookbook works, like a roving tablist.
  const onThumbKey = (event: KeyboardEvent) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (look + step + looks.length) % looks.length;
    setLook(next);
    thumbs.current[next]?.focus();
  };

  return (
    <div className="ls" id="top">
      <a className="ls-skip" href="#collection">Skip to the collection</a>
      <header className="ls-header">
        <a className="ls-mark" href="#top" aria-label="Uncommon Form, back to top">Uncommon Form</a>
        <nav aria-label="Brand">
          <ol>{nav.map((item, i) => <li key={item.id}><a href={`#${item.id}`}><span>{numerals[i]}</span>{item.label}</a></li>)}</ol>
        </nav>
      </header>

      <main>
        <section className="ls-hero" aria-labelledby="ls-title">
          <div className="ls-hero-text">
            <p className="ls-kicker">Collection No. {brand.number}</p>
            <h1 id="ls-title">{brand.collection}</h1>
            <p className="ls-statement">{brand.statement[0]}<br />{brand.statement[1]}</p>
          </div>
          <figure className="ls-hero-work">
            <img {...frame('sculpture', 0)} sizes="(max-width: 760px) 78vw, 30vw" alt={alts.sculpture[0]} width="512" height="1024" fetchPriority="high" />
            <figcaption className="ls-wall-label">
              <span>Uncommon Form</span>
              <span><em>Off Centre</em>, 2026</span>
              <span>Charcoal cotton, body, light</span>
            </figcaption>
          </figure>
        </section>

        <section id="collection" className="ls-room ls-collection" aria-labelledby="ls-collection-title">
          <p className="ls-room-number">Room I</p>
          <h2 id="ls-collection-title">The Collection</h2>
          <p className="ls-curator">{collection.intro}</p>
          <ol className="ls-wall">
            {collection.pieces.map((piece, i) => (
              <li key={piece.id} className={`ls-work ls-work-${i}`}>
                <figure>
                  <div className="ls-mount">
                    <img {...frame('sculpture', pieceFrames[i].index)} sizes="(max-width: 760px) 70vw, 22vw" alt="" width="512" height="1024" loading="lazy" style={{ objectPosition: pieceFrames[i].position }} />
                  </div>
                  <figcaption className="ls-wall-label">
                    <span>No. {i + 1}</span>
                    <strong>{piece.name}</strong>
                    <span>{piece.note}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </section>

        <section id="lookbook" className="ls-room ls-lookbook" aria-labelledby="ls-lookbook-title">
          <p className="ls-room-number">Room II</p>
          <h2 id="ls-lookbook-title">A slow walk</h2>
          <div className="ls-stage">
            {/* All works stay mounted so the change is a crossfade, not a reload. */}
            <div className="ls-stage-images">
              {looks.map((item, i) => (
                <img key={item.id} {...frame('sculpture', i)} sizes="(max-width: 760px) 84vw, 36vh" alt={alts.sculpture[i]} width="512" height="1024" loading="lazy" data-active={look === i} aria-hidden={look !== i} />
              ))}
            </div>
            <div className="ls-stage-text">
              <p className="ls-count" aria-hidden="true">{['i', 'ii', 'iii'][look]}<span> / iii</span></p>
              <div aria-live="polite" aria-atomic="true">
                <h3>{looks[look].title}</h3>
                <p>{looks[look].text}</p>
              </div>
              <div className="ls-thumbs" role="group" aria-label="Lookbook works" onKeyDown={onThumbKey}>
                {looks.map((item, i) => (
                  <button key={item.id} ref={el => { thumbs.current[i] = el; }} type="button" aria-pressed={look === i} tabIndex={look === i ? 0 : -1} onClick={() => setLook(i)}>
                    <img {...frame('sculpture', i)} sizes="64px" alt="" width="512" height="1024" loading="lazy" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="garment" className="ls-room ls-object" aria-labelledby="ls-object-title">
          <p className="ls-room-number">Room III</p>
          <figure className="ls-passepartout">
            <img {...frame('sculpture', 2)} sizes="(max-width: 760px) 80vw, 420px" alt={alts.sculpture[2]} width="512" height="1024" loading="lazy" />
          </figure>
          <div className="ls-entry">
            <h2 id="ls-object-title">{garment.name}</h2>
            <p className="ls-entry-intro">{garment.intro}</p>
            <dl>
              <div><dt>Medium</dt><dd>Charcoal cotton</dd></div>
              <div><dt>Form</dt><dd>Asymmetric coat, sculpted sleeve</dd></div>
              <div><dt>Fit</dt><dd>One form, gender-neutral</dd></div>
              <div><dt>Collection</dt><dd>{brand.collection}, 2026</dd></div>
            </dl>
            <Accordion headingLevel={3} items={garment.details.map(item => ({ id: item.id, title: item.label, content: <p>{item.text}</p> }))} />
            <p className="ls-note">{garment.disclaimer}</p>
          </div>
        </section>

        <section id="manifesto" className="ls-room ls-manifesto" aria-labelledby="ls-manifesto-title">
          <p className="ls-room-number">Room IV</p>
          <h2 id="ls-manifesto-title"><span>{brand.statement[0]}</span> <em>{brand.statement[1]}</em></h2>
          <p className="ls-essay">{manifesto}</p>
        </section>
      </main>

      <footer className="ls-footer">
        <p className="ls-mark">Uncommon Form</p>
        <nav aria-label="Footer"><ol>{nav.map((item, i) => <li key={item.id}><a href={`#${item.id}`}>{numerals[i]}. {item.label}</a></li>)}</ol></nav>
        <p>{colophon}</p>
      </footer>
    </div>
  );
}
