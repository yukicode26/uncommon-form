import { useEffect, useRef, useState } from 'react';
import { Button } from '../../components';
import { alts, brand, collection, frame, garment, looks, manifesto, colophon, nav } from './content';
import './raw-form.css';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Concept A. A brutalist broadsheet: displaced type, hard monochrome photography, a horizontal contact strip and an annotated garment. */
export function RawForm() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [detail, setDetail] = useState(0);
  const [position, setPosition] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Escape closes the mobile index and returns focus to its toggle.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const scrollStrip = (direction: 1 | -1) => strip.current?.scrollBy({ left: direction * strip.current.clientWidth * 0.75, behavior: reduceMotion() ? 'auto' : 'smooth' });
  const onStripScroll = () => {
    const el = strip.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setPosition(max > 0 ? el.scrollLeft / max : 0);
  };

  return (
    <div className="rf" id="top">
      <a className="rf-skip" href="#collection">Skip to collection</a>
      <header className="rf-header">
        <a className="rf-mark" href="#top" aria-label="Uncommon Form, back to top">UNCOMMON<br />FORM</a>
        <p className="rf-meta">Collection {brand.number} / {brand.collection}<br />{brand.city}, AU</p>
        <Button ref={menuButton} className="rf-menu" aria-expanded={menuOpen} aria-controls="rf-index" onClick={() => setMenuOpen(open => !open)}>
          Index
        </Button>
        <nav id="rf-index" className="rf-nav" data-open={menuOpen} aria-label="Brand">
          <ol>
            {nav.map((item, i) => (
              <li key={item.id}><a href={`#${item.id}`} onClick={() => setMenuOpen(false)}><span>0{i + 1}</span>{item.label}</a></li>
            ))}
          </ol>
        </nav>
      </header>

      <main>
        <section className="rf-hero" aria-labelledby="rf-title">
          <h1 id="rf-title" className="rf-title">
            <span className="rf-off">Off</span>
            <span className="rf-centre">Centre<span className="rf-dot">.</span></span>
          </h1>
          <figure className="rf-hero-photo">
            <img {...frame('raw', 0)} sizes="(max-width: 760px) 92vw, 34vw" alt={alts.raw[0]} width="512" height="1024" fetchPriority="high" />
          </figure>
          <p className="rf-statement">{brand.statement[0]}<br />{brand.statement[1]}</p>
          <p className="rf-coords" aria-hidden="true">37.81° S<br />144.96° E</p>
        </section>

        <section id="collection" className="rf-collection" aria-labelledby="rf-collection-title">
          <p className="rf-label">01 — Collection</p>
          <h2 id="rf-collection-title" className="rf-h2">{brand.collection}<br /><span>is three pieces.</span></h2>
          <p className="rf-intro">{collection.intro}</p>
          <figure className="rf-collection-photo">
            <img {...frame('raw', 1)} sizes="(max-width: 760px) 92vw, 36vw" alt={alts.raw[1]} width="512" height="1024" loading="lazy" />
            <figcaption>Look 02</figcaption>
          </figure>
          <ol className="rf-pieces">
            {collection.pieces.map((piece, i) => (
              <li key={piece.id}><span className="rf-num">0{i + 1}</span><span className="rf-piece">{piece.name}</span><span className="rf-note">{piece.note}</span></li>
            ))}
          </ol>
        </section>

        <section id="lookbook" className="rf-lookbook" aria-labelledby="rf-lookbook-title">
          <div className="rf-strip-bar">
            <p className="rf-label">02 — Lookbook</p>
            <h2 id="rf-lookbook-title">Nothing stands still</h2>
            <div className="rf-strip-controls">
              <span className="rf-progress" aria-hidden="true"><span style={{ transform: `scaleX(${0.12 + position * 0.88})` }} /></span>
              <Button aria-controls="rf-strip" aria-label="Previous frames" onClick={() => scrollStrip(-1)}>←</Button>
              <Button aria-controls="rf-strip" aria-label="Next frames" onClick={() => scrollStrip(1)}>→</Button>
            </div>
          </div>
          {/* Focusable scroller: arrow keys scroll it natively once it has focus. */}
          <div id="rf-strip" ref={strip} className="rf-strip" tabIndex={0} role="region" aria-label="Lookbook frames, scroll horizontally" onScroll={onStripScroll}>
            {looks.map((look, i) => (
              <figure key={look.id} className={`rf-frame rf-frame-${i}`}>
                <img {...frame('raw', i)} sizes="(max-width: 760px) 80vw, 40vh" alt={alts.raw[i]} width="512" height="1024" loading="lazy" />
                <figcaption><span>Frame 0{i + 1} / 03 — {look.label}</span><strong>{look.title}</strong>{look.text}</figcaption>
              </figure>
            )).flatMap((figure, i) => i === 1 ? [<p key="cut" className="rf-cut">No right way to wear yourself.</p>, figure] : [figure])}
          </div>
        </section>

        <section id="garment" className="rf-garment" aria-labelledby="rf-garment-title">
          <p className="rf-label">03 — Object</p>
          <figure className="rf-garment-photo">
            <img {...frame('raw', 2)} sizes="(max-width: 760px) 92vw, 512px" alt={alts.raw[2]} width="512" height="1024" loading="lazy" />
            {garment.details.map((item, i) => (
              <span key={item.id} className={`rf-pin rf-pin-${i}`} data-active={detail === i} aria-hidden="true">{i + 1}</span>
            ))}
          </figure>
          <div className="rf-garment-copy">
            <h2 id="rf-garment-title" className="rf-h2">The Offset<br />Coat.</h2>
            <p>{garment.intro}</p>
            <div className="rf-legend" role="group" aria-label="Garment details">
              {garment.details.map((item, i) => (
                <Button key={item.id} aria-pressed={detail === i} onClick={() => setDetail(i)}><span>0{i + 1}</span>{item.label}</Button>
              ))}
            </div>
            <p className="rf-annotation" aria-live="polite"><strong>{garment.details[detail].label}.</strong> {garment.details[detail].text}</p>
            <p className="rf-small">{garment.disclaimer}</p>
          </div>
        </section>

        <section id="manifesto" className="rf-manifesto" aria-labelledby="rf-manifesto-title">
          <p className="rf-label">04 — Manifesto</p>
          <h2 id="rf-manifesto-title">
            <span>Wear</span> <span>what</span> <span>you are.</span> <span className="rf-red">Not what <span className="rf-struck">you’re told.</span></span>
          </h2>
          <p className="rf-manifesto-text">{manifesto}</p>
        </section>
      </main>

      <footer className="rf-footer">
        <nav aria-label="Footer"><ol>{nav.map((item, i) => <li key={item.id}><a href={`#${item.id}`}>0{i + 1} {item.label}</a></li>)}</ol></nav>
        <p>{colophon}</p>
        <p className="rf-footer-mark" aria-hidden="true">UNCOMMON</p>
      </footer>
    </div>
  );
}
