import { useState } from 'react';
import { Tabs } from '../../components';
import { alts, brand, collection, frame, garment, looks, manifesto, colophon, nav, triptych } from './content';
import './beautiful-chaos.css';

// Cut-out letters: each is styled by its position, the whole word is read once via aria-label.
function Ransom({ text, className = '' }: { text: string; className?: string }) {
  return <span className={`bc-ransom ${className}`} aria-hidden="true">{[...text].map((char, i) => char === ' ' ? <span key={i} className="bc-gap" /> : <span key={i}>{char}</span>)}</span>;
}

const ticker = `${brand.statement[0]} ✳ ${brand.statement[1]} ✳ `;
const manifestoWords = 'Wear what you are. Not what you’re told.'.split(' ');

/** Concept C. A street zine: cut-out type, taped photographs, a contact sheet you mark up and sticker tabs. */
export function BeautifulChaos() {
  const [look, setLook] = useState(0);

  return (
    <div className="bc" id="top">
      <a className="bc-skip" href="#collection">Skip to collection</a>
      <header className="bc-header">
        <a href="#top" className="bc-mark"><span className="bc-sr">Uncommon Form, back to top</span><Ransom text="UNCOMMON FORM" /></a>
        <nav aria-label="Brand"><ul>{nav.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ul></nav>
      </header>

      <main>
        <section className="bc-hero" aria-labelledby="bc-title">
          <h1 id="bc-title" className="bc-title"><span className="bc-off">Off</span> <span className="bc-centre">Centre</span></h1>
          <figure className="bc-polaroid bc-hero-a">
            <img {...frame('chaos', 0)} sizes="(max-width: 760px) 58vw, 26vw" alt={alts.chaos[0]} width="512" height="1024" fetchPriority="high" />
          </figure>
          <figure className="bc-polaroid bc-hero-b">
            <img {...frame('chaos', 1)} sizes="(max-width: 760px) 44vw, 17vw" alt={alts.chaos[1]} width="512" height="1024" />
          </figure>
          <p className="bc-burst">Collection<br /><strong>No.{brand.number}</strong></p>
          <p className="bc-typed">{brand.statement[0]}<br />{brand.statement[1]}</p>
          <div className="bc-ticker" aria-hidden="true"><span>{ticker.repeat(6)}</span></div>
        </section>

        <section id="collection" className="bc-collection" aria-labelledby="bc-collection-title">
          <h2 id="bc-collection-title" className="bc-h2">Three pieces. <em>Zero rules.</em></h2>
          <p className="bc-intro">{collection.intro}</p>
          <figure className="bc-cutout">
            <img {...frame('chaos', 2)} sizes="(max-width: 760px) 80vw, 30vw" alt={alts.chaos[2]} width="512" height="1024" loading="lazy" />
          </figure>
          <ol className="bc-tickets">
            {collection.pieces.map((piece, i) => (
              <li key={piece.id} className={`bc-ticket bc-ticket-${i}`}>
                <span className="bc-ticket-num">{i + 1}</span>
                <strong>{piece.name}</strong>
                <span>{piece.note}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="lookbook" className="bc-lookbook" aria-labelledby="bc-lookbook-title">
          <h2 id="bc-lookbook-title" className="bc-h2">Contact <em>sheet</em></h2>
          <p className="bc-hint">Mark a frame to blow it up.</p>
          <div className="bc-lightbox">
            <div className="bc-sheet">
              <img src={triptych('chaos')} alt="" width="1536" height="1024" loading="lazy" />
              <div className="bc-marks" role="group" aria-label="Lookbook frames">
                {looks.map((item, i) => (
                  <button key={item.id} type="button" aria-pressed={look === i} onClick={() => setLook(i)}>
                    <span className="bc-frame-no">{String(i + 1).padStart(2, '0')}A</span>
                    <span className="bc-sr">Frame {i + 1}: {item.label}</span>
                    <svg className="bc-circle" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength={400} d="M50 4C76 3 96 22 95 52S70 97 46 96 4 74 5 48 26 6 58 7" /></svg>
                  </button>
                ))}
              </div>
            </div>
            <figure className="bc-loupe">
              <img key={look} {...frame('chaos', look)} sizes="(max-width: 900px) 70vw, 24vw" alt={alts.chaos[look]} width="512" height="1024" />
              <figcaption aria-live="polite" aria-atomic="true"><strong>{looks[look].title}</strong> {looks[look].text}</figcaption>
            </figure>
          </div>
        </section>

        <section id="garment" className="bc-garment" aria-labelledby="bc-garment-title">
          <figure className="bc-torn">
            <img {...frame('chaos', 2)} sizes="(max-width: 760px) 86vw, 40vw" alt="" width="512" height="1024" loading="lazy" />
          </figure>
          <div className="bc-garment-copy">
            <h2 id="bc-garment-title" className="bc-h2">The Offset <em>Coat</em></h2>
            <p>{garment.intro}</p>
            <div className="bc-tabs">
              <Tabs label="Garment details" items={garment.details.map(item => ({ id: item.id, label: item.label, content: <p>{item.text}</p> }))} />
            </div>
            <p className="bc-small">{garment.disclaimer}</p>
          </div>
        </section>

        <section id="manifesto" className="bc-manifesto" aria-labelledby="bc-manifesto-title">
          <h2 id="bc-manifesto-title" className="bc-note">
            {manifestoWords.map((word, i) => <span key={i} className={`bc-word bc-word-${i}`}>{word}</span>).flatMap((word, i) => i ? [' ', word] : [word])}
          </h2>
          <p className="bc-memo">{manifesto}</p>
        </section>
      </main>

      <footer className="bc-footer">
        <p className="bc-footer-mark" aria-hidden="true"><Ransom text="UNCOMMON" /><Ransom text="FORM" /></p>
        <nav aria-label="Footer"><ul>{nav.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ul></nav>
        <p>{colophon}</p>
      </footer>
    </div>
  );
}
