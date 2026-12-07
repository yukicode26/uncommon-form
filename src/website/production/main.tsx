
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RawFormPage } from './RawFormPage'
import '../../index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RawFormPage />
  </StrictMode>,
)
