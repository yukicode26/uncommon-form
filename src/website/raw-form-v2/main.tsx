import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../index.css';
import { RawFormV2 } from './RawFormV2';

createRoot(document.getElementById('root')!).render(<StrictMode><RawFormV2 exploration /></StrictMode>);
