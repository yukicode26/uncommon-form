import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../index.css';
import { Exploration } from './Exploration';

createRoot(document.getElementById('root')!).render(<StrictMode><Exploration /></StrictMode>);
