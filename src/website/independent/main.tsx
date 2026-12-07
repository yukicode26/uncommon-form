import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../index.css';
import { Compare } from './Compare';

const concept = new URLSearchParams(window.location.search).get('concept');
const names: Record<string, string> = { cut: 'A — Cut to You', lamplight: 'B — Lamplight', unclaimed: 'C — Unclaimed' };
if (concept && names[concept]) document.title = `${names[concept]} · UNCOMMON FORM`;

createRoot(document.getElementById('root')!).render(<StrictMode><Compare concept={concept} /></StrictMode>);
