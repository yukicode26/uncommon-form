import { useState } from 'react';
import { Accordion, Button } from '../../components';
import './exploration.css';

export type Concept = 'raw' | 'sculpture' | 'chaos';
const concepts = [
  { id: 'raw', letter: 'A', name: 'Raw Form', description: 'A collision of body and architecture. Hard cuts, oversized type and concrete.' },
  { id: 'sculpture', letter: 'B', name: 'Living Sculpture', description: 'A study of cloth in space. Quiet typography, warm light and room to breathe.' },
  { id: 'chaos', letter: 'C', name: 'Beautiful Chaos', description: 'An independent spirit, cut and pasted. Electric colour and a restless rhythm.' },
] as const;
const photographs = import.meta.glob<string>('./assets/*-*.jpg', { eager: true, query: '?url', import: 'default' });
const looks = [
  { name: 'The Offset Coat', description: 'An oversized, asymmetric charcoal cotton coat with a sculpted sleeve.', detail: 'A shifted fastening. A generous sleeve. Room to move, and room to be yourself.' },
  { name: 'A different angle', description: 'A seated model explores the volume and folds of the Offset Coat.', detail: 'The same form, seen differently. Volume changes with the body inside it.' },
  { name: 'Closer to the cloth', description: 'A close study of the Offset Coat’s charcoal cotton folds and seam.', detail: 'Follow the seam. Charcoal cotton holds the shape without hiding its texture.' },
];

function Photo({ concept, panel = 0, className = '', eager = false }: { concept: Concept; panel?: number; className?: string; eager?: boolean }) {
  const source = photographs[`./assets/${concept}-${panel}.jpg`];
  const small = photographs[`./assets/${concept}-${panel}-small.jpg`];
  return <div className={`uf-photo ${className}`}><img src={source} srcSet={`${small} 320w, ${source} 512w`} sizes="(max-width: 640px) 85vw, (max-width: 1050px) 45vw, 40vw" alt={looks[panel].description} width="512" height="1024" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" /></div>;
}

function Identity({ concept }: { concept: Concept }) {
  return <header className="uf-header">
    <a className="uf-wordmark" href="#top" aria-label="Uncommon Form, back to top">UNCOMMON<br />FORM<span aria-hidden="true">✳</span></a>
    <span className="uf-location">Independent by design.<br />Melbourne, Australia.</span>
    <nav aria-label="Brand"><a href="#collection">Collection</a><a href="#lookbook">Lookbook</a><a href="#manifesto">Our thinking</a></nav>
    <span className="uf-edition">{concept === 'sculpture' ? 'Studies in form — No. 01' : 'OFF CENTRE / COLLECTION 01'}</span>
  </header>;
}

function Hero({ concept }: { concept: Concept }) {
  if (concept === 'raw') return <section className="uf-hero uf-raw-hero" aria-labelledby="hero-title">
    <div className="uf-raw-title"><p>Clothes for a world without a dress code.</p><h1 id="hero-title">OFF<br /><span>CENTRE.</span></h1><a className="uf-link" href="#collection">Enter the collection <span>↘</span></a></div>
    <Photo concept={concept} eager className="uf-hero-photo" />
    <span className="uf-red-note">NO RIGHT WAY<br />TO WEAR YOURSELF.</span>
    <div className="uf-hero-bottom"><p>Wear what you are.<br />Not what you're told.</p><span>01 — A STUDY IN INDIVIDUALITY</span><a href="#lookbook" aria-label="Scroll to lookbook">↓</a></div>
  </section>;
  if (concept === 'sculpture') return <section className="uf-hero uf-sculpture-hero" aria-labelledby="hero-title">
    <div className="uf-gallery-intro"><p>Collection 01 — Off Centre</p><h1 id="hero-title">The body.<br />The cloth.<br /><em>The in-between.</em></h1><p>Wear what you are.<br />Not what you're told.</p><a className="uf-link" href="#collection">Explore the collection <span>↗</span></a></div>
    <figure><Photo concept={concept} eager className="uf-hero-photo" /><figcaption><span>Fig. 01 — The Offset Coat</span><span>Cloth, body, space.</span></figcaption></figure>
    <p className="uf-vertical">An ongoing conversation with form.</p>
  </section>;
  return <section className="uf-hero uf-chaos-hero" aria-labelledby="hero-title">
    <div className="uf-chaos-heading"><p>Collection 01. No dress code.</p><h1 id="hero-title">OFF<br /><em>CENTRE!</em></h1></div>
    <Photo concept={concept} eager className="uf-chaos-main" /><Photo concept={concept} panel={1} className="uf-chaos-second" />
    <span className="uf-chaos-stamp" aria-hidden="true">BE<br />YOUR<br />OWN.</span>
    <div className="uf-chaos-message"><p>Wear what you are.<br />Not what you're told.</p><a className="uf-link" href="#collection">Meet the collection ↗</a></div>
    <p className="uf-chaos-caption">Made to stand out. Worn your way.</p>
  </section>;
}

export function Prototype({ concept }: { concept: Concept }) {
  const [look, setLook] = useState(0);
  return <div className={`uf uf-${concept}`} data-brand="uncommon" data-theme="light" id="top">
    <a className="uf-skip" href="#collection">Skip to collection</a>
    <Identity concept={concept} />
    <main>
      <Hero concept={concept} />
      <section id="collection" className="uf-collection uf-section" aria-labelledby="collection-title">
        <div className="uf-section-intro"><p>Collection 01 / Off Centre</p><h2 id="collection-title">A little out<br />of <em>line.</em></h2><p>Unexpected volume. Familiar cloth.<br />A collection that leaves room for you.</p><a className="uf-link" href="#garment">Discover the Offset Coat ↗</a></div>
        <figure className="uf-collection-figure"><Photo concept={concept} panel={1} /><figcaption><span>The Offset Coat</span><span>One form. Your expression.</span></figcaption></figure>
        <p className="uf-collection-aside">Gender-neutral pieces.<br />Unconventional silhouettes.<br />An independent point of view.</p>
      </section>
      <section id="lookbook" className="uf-lookbook uf-section" aria-labelledby="lookbook-title">
        <div className="uf-lookbook-heading"><p>A study in movement</p><h2 id="lookbook-title">Nothing<br /><em>stands still.</em></h2><p>Three ways of seeing the same form.<br />Select a frame to look closer.</p></div>
        <div className="uf-lookbook-stage"><Photo concept={concept} panel={look} className={look === 0 ? 'uf-look-silhouette' : ''} /><div className="uf-lookbook-caption" aria-live="polite" aria-atomic="true"><span>FRAME 0{look + 1} / 03</span><h3>{looks[look].name}</h3><p>{looks[look].detail}</p></div></div>
        <div className="uf-look-controls" role="group" aria-label="Lookbook frames">{looks.map((item, i) => <Button key={item.name} className="uf-frame-button" aria-pressed={look === i} onClick={() => setLook(i)}>0{i + 1}<span>{['Full silhouette', 'In movement', 'Fabric study'][i]}</span></Button>)}</div>
      </section>
      <section id="garment" className="uf-garment uf-section" aria-labelledby="garment-title">
        <Photo concept={concept} panel={2} />
        <div className="uf-garment-copy"><p>Object study / 001</p><h2 id="garment-title">The<br /><em>Offset Coat.</em></h2><p>An asymmetric line, a sculpted sleeve, a shape that feels like your own. Clothing as a conversation, never a rule.</p><p className="uf-sample-note">Collection concept — an imagined garment, not for sale.</p><Accordion items={[
          { id: 'shape', title: 'Shape & fit', content: <p>A generous, gender-neutral silhouette with dropped shoulders and an asymmetric front. This prototype does not represent a measured size range.</p> },
          { id: 'material', title: 'Material study', content: <p>Envisioned in charcoal cotton with a dry, tactile finish. Fabric and construction are creative proposals, not verified manufacturing specifications.</p> },
          { id: 'care', title: 'Design notes', content: <p>The folded sleeve plays with shadow and volume. A single shifted seam gives a familiar coat a different point of view.</p> },
        ]} /></div>
      </section>
      <section id="manifesto" className="uf-manifesto uf-section" aria-labelledby="manifesto-title"><p>Our thinking</p><h2 id="manifesto-title">Wear what<br />{' '}you <em>are.</em><br /><span>Not what<br />{' '}you're told.</span></h2><div className="uf-manifesto-bottom"><span>UNCOMMON FORM<br />Melbourne, Australia.</span><p>We see clothing as a space for self-expression. A place where art meets the everyday, and difference belongs. No fixed roles. No right silhouette. Just you, taking your own shape.</p><a className="uf-link" href="#top">Find your own form ↑</a></div></section>
    </main>
    <footer className="uf-footer"><a className="uf-footer-brand" href="#top">UNCOMMON FORM</a><div><p>Independent fashion. Independent thought.</p><nav aria-label="Footer"><a href="#collection">Collection</a><a href="#lookbook">Lookbook</a><a href="#manifesto">Manifesto</a></nav></div><p>Fictional label · Original AI-generated imagery<br />Design exploration only · Melbourne, 2026</p></footer>
  </div>;
}

export function Exploration() {
  const selected = new URLSearchParams(window.location.search).get('concept');
  const concept = concepts.find(item => item.id === selected);
  if (concept) return <><aside className="uf-preview-bar" aria-label="Design comparison"><a href="/exploration.html">← All directions</a><span>{concept.letter} — {concept.name}</span><nav aria-label="Switch concept">{concepts.map(item => <a key={item.id} href={`?concept=${item.id}`} aria-current={concept.id === item.id ? 'page' : undefined}>{item.letter}<span className="uf-switch-name"> — {item.name}</span></a>)}</nav></aside><Prototype concept={concept.id} /></>;
  return <main className="uf-comparison"><p className="uf-review-label">PROJECT 08 / STAGE 1 / DESIGN EXPLORATION</p><h1>One label.<br />Three points of view.</h1><p className="uf-comparison-intro">UNCOMMON FORM. Independent fashion from Melbourne.<br />The same collection, seen through three different lenses.</p><div className="uf-direction-grid">{concepts.map(item => <a href={`?concept=${item.id}`} className={`uf-direction uf-direction-${item.id}`} key={item.id}><div className="uf-direction-art"><Photo concept={item.id} eager /><span>{item.letter}</span></div><div className="uf-direction-copy"><h2>{item.name} ↗</h2><p>{item.description}</p><span>Open responsive prototype</span></div></a>)}</div><p className="uf-review-note">All directions are open for review. No concept has been selected.<br />Fictional brand and garments. Original AI-generated imagery. No shopping or account services.</p><a href="/">Return to the existing design system showcase ↗</a></main>;
}
