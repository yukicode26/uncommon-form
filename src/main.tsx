
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RawFormV2 } from './website/raw-form-v2/RawFormV2'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RawFormV2 motion />
  </StrictMode>,
)
