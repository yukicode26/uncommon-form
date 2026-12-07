import { frame, type Concept } from './content';
import { RawForm } from './RawForm';
import { LivingSculpture } from './LivingSculpture';
import { BeautifulChaos } from './BeautifulChaos';
import './review.css';

// Review shell for the revised (Claude) exploration. The Codex set stays at /exploration.html.
const concepts = [
  { id: 'raw', letter: 'A', name: 'Raw Form', line: 'A brutalist broadsheet. Displaced type, hard monochrome, one red.', Page: RawForm },
  { id: 'sculpture', letter: 'B', name: 'Living Sculpture', line: 'An exhibition catalogue. Rooms, wall labels and a slow walk.', Page: LivingSculpture },
  { id: 'chaos', letter: 'C', name: 'Beautiful Chaos', line: 'A street zine. Cut-out letters, taped flash photographs, a marked contact sheet.', Page: BeautifulChaos },
] as const satisfies readonly { id: Concept; [key: string]: unknown }[];

export function Review({ concept }: { concept: string | null }) {
  const current = concepts.find(item => item.id === concept);
  if (current) {
    return <>
      <aside className="rv-bar" aria-label="Design review">
        <a href="?">All revised directions</a>
        <nav aria-label="Switch direction">{concepts.map(item => <a key={item.id} href={`?concept=${item.id}`} aria-current={item.id === current.id ? 'page' : undefined}>{item.letter}<span> {item.name}</span></a>)}</nav>
      </aside>
      <current.Page />
    </>;
  }
  return <main className="rv-index">
    <p>Project 08 · Stage 1 · Revised exploration · No direction selected</p>
    <h1>UNCOMMON FORM — three directions, rebuilt independently</h1>
    <ul>
      {concepts.map(item => (
        <li key={item.id} className={`rv-card rv-${item.id}`}>
          <a href={`?concept=${item.id}`}>
            <img {...frame(item.id, 0)} sizes="(max-width: 760px) 90vw, 30vw" alt="" width="512" height="1024" />
            <span className="rv-letter">{item.letter}</span>
            <strong>{item.name}</strong>
            <span>{item.line}</span>
          </a>
        </li>
      ))}
    </ul>
    <p><a href="/exploration.html">Original Codex prototypes</a> · <a href="/">Design system showcase</a></p>
  </main>;
}
