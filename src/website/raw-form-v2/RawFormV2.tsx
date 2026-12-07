import { useEffect, useRef, useState } from 'react';
import { Button, Tabs } from '../../components';
import { photos } from './photos';
import { useEditorialMotion } from './useEditorialMotion';
import './raw-form-v2.css';

type PhotoKey = keyof typeof photos;
const campaign: { photo: PhotoKey; title: string; line: string }[] = [
  { photo: 'seated', title: 'A moment held.', line: 'Sculptural volume, at rest on weathered stone.' },
  { photo: 'rest', title: 'Still, never static.', line: 'A different posture. A different shape in the cloth.' },
  { photo: 'standing', title: 'Room to be.', line: 'A full-length study of black layers against living green.' },
  { photo: 'lean', title: 'Between body and space.', line: 'Concrete holds its form. Cloth finds another.' },
  { photo: 'drape', title: 'An unexpected line.', line: 'Folded planes, softened by the person inside.' },
  { photo: 'portrait', title: 'Closer to yourself.', line: 'A collar, a shoulder, an independent point of view.' },
];
const studies: { photo: PhotoKey; name: string; title: string; description: string }[] = [
  { photo: 'standing', name: 'Structure', title: 'A stronger silhouette.', description: 'A raised collar and an asymmetric front draw a line through space. The body gives it meaning.' },
  { photo: 'lean', name: 'Volume', title: 'Space for the person inside.', description: 'Generous sleeves and overlapping planes create volume without fixing the body to a shape.' },
  { photo: 'drape', name: 'Drape', title: 'Nothing falls the same way.', description: 'A fold changes with a shoulder, a hand, a small shift in posture. Form is always a conversation.' },
];
const nav = [{ id: 'v2-collection', label: 'Collection' }, { id: 'v2-lookbook', label: 'Lookbook' }, { id: 'v2-manifesto', label: 'Manifesto' }, { id: 'v2-studio', label: 'Studio' }];

function Photo({ name, eager = false, sizes = '(max-width: 700px) 92vw, 45vw' }: { name: PhotoKey; eager?: boolean; sizes?: string }) {
  return <img {...photos[name]} sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />;
}

export function RawFormV2({ exploration = false, motion = false }: { exploration?: boolean; motion?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useEditorialMotion(root, motion);
  const [menuOpen, setMenuOpen] = useState(false);
  const [study, setStudy] = useState(0);
  const [current, setCurrent] = useState(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const thumbnails = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus(); }
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [menuOpen]);

  const selectFrame = (index: number) => {
    const next = (index + campaign.length) % campaign.length;
    setCurrent(next);
    const button = thumbnails.current?.querySelectorAll('button')[next];
    if (button && thumbnails.current) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      thumbnails.current.scrollTo({ left: button.offsetLeft - thumbnails.current.clientWidth / 2 + button.clientWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return <div className="rfv2" data-theme="light" data-motion={motion || undefined} id="v2-top" ref={root}>
    <a className="v2-skip" href="#v2-collection" target="_self">Skip to collection</a>
    <header className="v2-header">
      <a className="v2-brand" href="#v2-top" target="_self" aria-label="Uncommon Form, back to top">UNCOMMON<br />FORM</a>
      <p className="v2-header-note">INDEPENDENT BY DESIGN.<br />MELBOURNE, AUSTRALIA.</p>
      <Button className="v2-menu" ref={menuButton} aria-expanded={menuOpen} aria-controls="v2-navigation" onClick={() => setMenuOpen(open => !open)}>Menu <span aria-hidden="true">{menuOpen ? '−' : '+'}</span></Button>
      <nav id="v2-navigation" data-open={menuOpen} aria-label="Brand navigation">{nav.map(item => <a key={item.id} href={`#${item.id}`} target="_self" onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>
    </header>
    <main>
      <section className="v2-hero" aria-labelledby="v2-title">
        <figure className="v2-hero-photo"><Photo name="seated" eager sizes="(max-width: 700px) 100vw, 72vw" /></figure>
        <div className="v2-hero-type"><p>COLLECTION 01 — OFF CENTRE</p><h1 id="v2-title"><span className="v2-title-line">RAW</span><br /><span className="v2-title-line">FORM</span></h1></div>
        <p className="v2-hero-caption">CLOTHING<br />IN ITS<br />ESSENTIAL<br />STATE.</p>
        <div className="v2-hero-study"><span>A STUDY IN<br />{' '}VOLUME,<br />{' '}STRUCTURE<br />{' '}AND SILHOUETTE.</span><a href="#v2-collection" target="_self" aria-label="Explore the collection">Explore <span aria-hidden="true">↘</span></a></div>
        <span className="v2-hero-edition">01 / 06 — MELBOURNE</span>
      </section>

      <section className="v2-collection v2-section" id="v2-collection" tabIndex={-1} aria-labelledby="v2-collection-title">
        <div className="v2-collection-intro"><div><p className="v2-eyebrow">COLLECTION 01</p><h2 id="v2-collection-title">THE<br />COLLECTION</h2></div><p>Three expressions of form.<br />A wardrobe for a less defined world.<br /><span>Select a study to look closer.</span></p></div>
        <div className="v2-studies" role="group" aria-label="Collection studies">{studies.map((item, index) => <Button key={item.name} className="v2-study" aria-pressed={study === index} onClick={() => setStudy(index)}><span className="v2-study-image"><Photo name={item.photo} sizes="(max-width: 700px) 88vw, 30vw" /></span><span className="v2-study-label"><span>0{index + 1} — {item.name}</span><span aria-hidden="true">↗</span></span></Button>)}</div>
        <div className="v2-study-description" aria-live="polite" aria-atomic="true"><h3>{studies[study].title}</h3><p>{studies[study].description}</p><a className="v2-text-link" href="#v2-details" target="_self">Study the details ↗</a></div>
      </section>

      <section className="v2-lookbook" id="v2-lookbook" tabIndex={-1} aria-labelledby="v2-lookbook-title">
        <div className="v2-lookbook-top"><p className="v2-eyebrow">THE CAMPAIGN / SIX FRAMES</p><div className="v2-frame-controls"><Button aria-label="Previous lookbook frame" onClick={() => selectFrame(current - 1)}>←</Button><Button aria-label="Next lookbook frame" onClick={() => selectFrame(current + 1)}>→</Button></div></div>
        <div className="v2-cinema" data-parallax="-60" tabIndex={0} role="region" aria-label="Cinematic lookbook, use arrow keys to change frame" onKeyDown={event => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); selectFrame(current + (event.key === 'ArrowRight' ? 1 : -1)); }
          else if (event.key === 'Home' || event.key === 'End') { event.preventDefault(); selectFrame(event.key === 'Home' ? 0 : campaign.length - 1); }
        }}>
          <div className="v2-cinema-copy"><h2 id="v2-lookbook-title">NOTHING<br />STANDS<br />{' '}<em>STILL.</em></h2><div className="v2-frame-caption" aria-live="polite" aria-atomic="true"><p>FRAME 0{current + 1} / 06</p><h3>{campaign[current].title}</h3><p>{campaign[current].line}</p></div></div>
          <figure className="v2-cinema-image" key={current}><Photo name={campaign[current].photo} sizes="(max-width: 700px) 88vw, 50vw" /></figure>
        </div>
        <div className="v2-filmstrip" ref={thumbnails} role="group" aria-label="Campaign frames">{campaign.map((frame, index) => <Button className="v2-thumbnail" aria-label={`Frame ${String(index + 1).padStart(2, '0')}: ${frame.title}`} aria-pressed={current === index} key={frame.photo} onClick={() => selectFrame(index)}><Photo name={frame.photo} sizes="180px" /><span aria-hidden="true">0{index + 1}</span></Button>)}</div>
      </section>

      <section className="v2-details v2-section" id="v2-details" data-parallax="100" data-parallax-origin="26" tabIndex={-1} aria-labelledby="v2-details-title">
        <div className="v2-details-heading"><p className="v2-eyebrow">CONSTRUCTION STUDIES</p><h2 id="v2-details-title">CLOSER<br />TO FORM.</h2><p>A surface. A fastening. A different view.<br />The quieter things that shape a silhouette.</p></div>
        <Tabs label="Garment construction studies" items={[
          { id: 'fabric', label: 'Fabric', content: <div className="v2-detail-panel"><figure><Photo name="fabric" /></figure><div><p className="v2-eyebrow">DETAIL STUDY / 01</p><h3>The surface.</h3><p>Light catches the grain of the black cloth. Deep folds turn a simple surface into something almost architectural.</p><p className="v2-detail-note">Fibre content is unspecified. This is a visual study, not a material specification.</p></div></div> },
          { id: 'collar', label: 'Collar', content: <div className="v2-detail-panel"><figure><Photo name="collar" /></figure><div><p className="v2-eyebrow">DETAIL STUDY / 02</p><h3>A line held.</h3><p>A raised collar frames the face. Dark buttons punctuate the cloth without breaking its quiet, continuous line.</p><p className="v2-detail-note">A campaign construction study. Fastenings and collar shapes vary between the photographed looks.</p></div></div> },
          { id: 'back', label: 'Back', content: <div className="v2-detail-panel"><figure><Photo name="back" /></figure><div><p className="v2-eyebrow">DETAIL STUDY / 03</p><h3>Another side.</h3><p>Overlapping back panels create a second silhouette. From behind, familiar outerwear becomes an arrangement of planes.</p><p className="v2-detail-note">This rear-view study has different panel construction. It is not an exact reverse of every campaign look.</p></div></div> },
        ]} />
      </section>

      <section className="v2-manifesto v2-section" id="v2-manifesto" data-parallax="80" tabIndex={-1} aria-labelledby="v2-manifesto-title"><div><p className="v2-eyebrow">OUR POINT OF VIEW</p><h2 id="v2-manifesto-title">WEAR<br />WHAT<br />YOU ARE.</h2><p className="v2-manifesto-line">Not what you’re told.</p></div><figure><Photo name="portrait" /></figure><p className="v2-manifesto-copy">We see clothing as a space for self-expression. Where art meets the everyday, and difference belongs. No fixed roles. No right silhouette. Just you, taking your own shape.</p></section>
    </main>
    <footer className="v2-footer" id="v2-studio" tabIndex={-1} aria-label="Studio"><div className="v2-footer-top"><p>UNCOMMON FORM<br />Independent fashion. Independent thought.<br />Melbourne, Australia.</p><nav aria-label="Footer navigation">{nav.slice(0, 3).map(item => <a key={item.id} href={`#${item.id}`} target="_self">{item.label}</a>)}</nav><p>Wear what you are.<br />Not what you’re told.</p></div><p className="v2-footer-wordmark" aria-hidden="true">UNCOMMON FORM</p><div className="v2-colophon"><span>© 2026 UNCOMMON FORM · Fictional label · AI-generated campaign</span>{exploration && <a href="/monochrome.html" target="_self">V2 design exploration / View monochrome archive ↗</a>}</div></footer>
  </div>;
}
