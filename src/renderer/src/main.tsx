import './assets/main.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import HorarioPage from './pages/HorarioPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HorarioPage />
  </StrictMode>
)
