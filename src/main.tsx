import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import CursorNetwork from './components/CursorNetwork'
import SiteBackground from './components/SiteBackground'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteBackground />
    <CursorNetwork />
    <App />
  </StrictMode>,
)
