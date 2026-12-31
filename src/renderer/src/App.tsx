import { useState } from 'react'
import AjustesPage from './pages/AjustesPage'
import HomePage from './pages/HomePage'
import HorarioPage from './pages/HorarioPage'

type View = 'home' | 'horario' | 'ajustes'

export default function App(): React.JSX.Element {
  const [view, setView] = useState<View>('home')

  if (view === 'horario') {
    return <HorarioPage onBack={() => setView('home')} />
  }

  if (view === 'ajustes') {
    return <AjustesPage onBack={() => setView('home')} />
  }

  return (
    <HomePage onOpenSchedule={() => setView('horario')} onOpenSettings={() => setView('ajustes')} />
  )
}
