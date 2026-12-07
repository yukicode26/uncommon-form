import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../index.css';
import { Review } from './Review';

const concept = new URLSearchParams(window.location.search).get('concept');
const names: Record<string, string> = { raw: 'A — Raw Form', sculpture: 'B — Living Sculpture', chaos: 'C — Beautiful Chaos' };
if (concept && names[concept]) document.title = `${names[concept]} · UNCOMMON FORM (revised)`;

createRoot(document.getElementById('root')!).render(<StrictMode><Review concept={concept} /></StrictMode>);
