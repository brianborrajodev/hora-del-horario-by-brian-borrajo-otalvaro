import { useState } from 'react'
import AjustesPage from './pages/AjustesPage'
import HomePage from './pages/HomePage'
import HorarioPage from './pages/HorarioPage'
import MisHorariosPage from './pages/MisHorariosPage'

type View = 'home' | 'horarios' | 'horario' | 'ajustes'

export default function App(): React.JSX.Element {
  const [view, setView] = useState<View>('home')
  const [editingScheduleId, setEditingScheduleId] = useState<string | null>(null)
  const [scheduleOrigin, setScheduleOrigin] = useState<View>('home')

  const openNewSchedule = (origin: View): void => {
    setEditingScheduleId(null)
    setScheduleOrigin(origin)
    setView('horario')
  }

  const openSchedule = (id: string): void => {
    setEditingScheduleId(id)
    setScheduleOrigin('horarios')
    setView('horario')
  }

  if (view === 'horario') {
    return <HorarioPage scheduleId={editingScheduleId} onBack={() => setView(scheduleOrigin)} />
  }

  if (view === 'horarios') {
    return (
      <MisHorariosPage
        onBack={() => setView('home')}
        onCreate={() => openNewSchedule('horarios')}
        onOpen={openSchedule}
      />
    )
  }

  if (view === 'ajustes') {
    return <AjustesPage onBack={() => setView('home')} />
  }

  return (
    <HomePage
      onCreateSchedule={() => openNewSchedule('home')}
      onOpenSchedules={() => setView('horarios')}
      onOpenSettings={() => setView('ajustes')}
    />
  )
}
