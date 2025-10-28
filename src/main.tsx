import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LandingPageDetetiveVirtual from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LandingPageDetetiveVirtual />
  </StrictMode>,
)
