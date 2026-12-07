import { CutToYou } from './cut/CutToYou';
import { Lamplight } from './lamplight/Lamplight';
import { Unclaimed } from './unclaimed/Unclaimed';
import './compare.css';

// Comparison page and per-concept routing for the independent exploration (?concept=…).
const concepts = [
  {
    id: 'cut', letter: 'A', name: 'Cut to You', Page: CutToYou,
    idea: 'The website is a cutting table. Every pattern is drafted live to the visitor’s own measurements, so “wear what you are” becomes literal.',
    decisions: ['Tape-measure navigation', 'Live parametric pattern drafting', 'Lookbook as a grading nest of four real bodies', 'Instruction-sheet manifesto'],
  },
  {
    id: 'lamplight', letter: 'B', name: 'Lamplight', Page: Lamplight,
    idea: 'A shadow theatre. The visitor holds the lamp; the collection is the shape each garment throws on the wall.',
    decisions: ['Lamp and shadows follow pointer or fader', 'Programme dialog for navigation', 'Lookbook as tableaux behind a curtain', 'Spotlight reveals the cloth'],
  },
  {
    id: 'unclaimed', letter: 'C', name: 'Unclaimed', Page: Unclaimed,
    idea: 'A Melbourne lost property office. Each garment arrives as if someone already lived in it; it is yours once it fits who you are.',
    decisions: ['Cabinet-drawer navigation', 'Catalogue cards behind divider tabs', 'Lookbook as luggage tags you turn over', 'Loupe that magnifies visible mending'],
  },
] as const;

export function Compare({ concept }: { concept: string | null }) {
  const current = concepts.find(c => c.id === concept);
  if (current) {
    return <>
      <aside className="ix-bar" aria-label="Exploration">
        <a href="?">← Compare all three</a>
        <nav aria-label="Switch concept">{concepts.map(c => <a key={c.id} href={`?concept=${c.id}`} aria-current={c.id === current.id ? 'page' : undefined}>{c.letter}<span> {c.name}</span></a>)}</nav>
      </aside>
      <current.Page />
    </>;
  }
  return (
    <main className="ix">
      <header>
        <p>Uncommon Form · Independent creative exploration · Melbourne</p>
        <h1>Three ways to wear what you are.</h1>
        <p className="ix-note">Three independent concepts for review. None is preferred. Each defines its own structure, palette, type, navigation and interaction.</p>
      </header>
      <ol className="ix-list">
        {concepts.map(c => (
          <li key={c.id} className={`ix-${c.id}`}>
            <span className="ix-letter" aria-hidden="true">{c.letter}</span>
            <h2><a href={`?concept=${c.id}`}>{c.name}</a></h2>
            <p>{c.idea}</p>
            <ul>{c.decisions.map(d => <li key={d}>{d}</li>)}</ul>
          </li>
        ))}
      </ol>
      <p className="ix-foot">Photography is not included: no image-generation tool or licensed shoot was available. Each concept carries its visuals in drawing, type and pattern, and the review document gives a full shot list for each. <a href="/">Design system showcase</a></p>
    </main>
  );
}
