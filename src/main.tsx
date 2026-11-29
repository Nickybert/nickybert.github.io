import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import CursorNetwork from './components/CursorNetwork'
import SiteBackground from './components/SiteBackground'
import KofiButton from './components/KofiButton' 

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteBackground />
    <CursorNetwork />
    <KofiButton /> 
    <App />
  </StrictMode>,
)
