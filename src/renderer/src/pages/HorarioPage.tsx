import { useRef, useState } from 'react'
import CatIllustration from '../components/CatIllustration'
import PawIcon from '../components/PawIcon'
import { loadSettings } from '../settings'
import {
  createEmptyScheduleData,
  createId,
  DAYS,
  getSchedule,
  MAX_HOURS,
  upsertSchedule,
  type ScheduleData
} from '../schedules'

interface HorarioPageProps {
  scheduleId: string | null
  onBack: () => void
}

function nextHourLabel(hours: string[]): string {
  const last = hours[hours.length - 1]
  const match = /^(\d{1,2}):(\d{2})$/.exec(last ?? '')
  if (match) {
    const hour = (Number(match[1]) + 1) % 24
    return `${String(hour).padStart(2, '0')}:${match[2]}`
  }
  return `${String(8 + hours.length).padStart(2, '0')}:00`
}

function loadInitial(scheduleId: string | null): {
  id: string
  name: string
  schedule: ScheduleData
} {
  if (scheduleId) {
    const existing = getSchedule(scheduleId)
    if (existing) {
      return { id: existing.id, name: existing.name, schedule: existing.data }
    }
  }
  return { id: createId(), name: '', schedule: createEmptyScheduleData() }
}

function HorarioPage({ scheduleId, onBack }: HorarioPageProps): React.JSX.Element {
  const [initial] = useState(() => loadInitial(scheduleId))
  const [currentId] = useState(initial.id)
  const [schedule, setSchedule] = useState<ScheduleData>(initial.schedule)
  const [scheduleName, setScheduleName] = useState(initial.name)
  const [isClearModalOpen, setIsClearModalOpen] = useState(false)
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false)
  const savedSnapshot = useRef(JSON.stringify({ name: initial.name, schedule: initial.schedule }))

  const currentSnapshot = JSON.stringify({ name: scheduleName, schedule })
  const hasChanges = currentSnapshot !== savedSnapshot.current
  const isEditing = scheduleId !== null

  const hourCount = schedule.hours.length
  const { highlightToday } = loadSettings()
  const todayIndex = highlightToday ? (new Date().getDay() + 6) % 7 : -1

  const addHour = (): void => {
    setSchedule((prev) => {
      if (prev.hours.length >= MAX_HOURS) return prev
      return {
        hours: [...prev.hours, nextHourLabel(prev.hours)],
        cells: [...prev.cells, Array<string>(DAYS.length).fill('')]
      }
    })
  }

  const removeHour = (): void => {
    setSchedule((prev) => {
      if (prev.hours.length <= 1) return prev
      return {
        hours: prev.hours.slice(0, -1),
        cells: prev.cells.slice(0, -1)
      }
    })
  }

  const updateHour = (row: number, value: string): void => {
    setSchedule((prev) => ({
      ...prev,
      hours: prev.hours.map((hour, i) => (i === row ? value : hour))
    }))
  }

  const updateCell = (row: number, col: number, value: string): void => {
    setSchedule((prev) => ({
      ...prev,
      cells: prev.cells.map((cells, r) =>
        cells.map((cell, c) => (r === row && c === col ? value : cell))
      )
    }))
  }

  const clearCells = (): void => {
    setSchedule((prev) => ({
      ...prev,
      cells: prev.cells.map((cells) => cells.map(() => ''))
    }))
    setIsClearModalOpen(false)
  }

  const saveScheduleAndReturn = (): void => {
    upsertSchedule({
      id: currentId,
      name: scheduleName,
      updatedAt: new Date().toISOString(),
      data: schedule
    })
    setIsSaveModalOpen(false)
    onBack()
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-cat-group">
          <button type="button" className="schedule-back-button" onClick={onBack}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
              <path
                d="M19 12H5m0 0 7-7m-7 7 7 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Volver</span>
          </button>
          <CatIllustration size={112} />
        </div>
        <div className="header-text">
          <p className="eyebrow schedule-eyebrow">
            {scheduleId ? 'Edición de horario' : 'Creación de horario'}
          </p>
          <h1>¡A poner orden!</h1>
          <p className="subtitle">Organiza tus días con calma, como un gato al sol.</p>
        </div>
        <button
          type="button"
          className="save-hint save-button"
          onClick={() => setIsSaveModalOpen(true)}
          disabled={isEditing && !hasChanges}
        >
          <PawIcon />
          <span>{isEditing ? 'Guardar cambios' : 'Guardar horario'}</span>
        </button>
      </header>

      <section className="toolbar" aria-label="Controles del horario">
        <div className="toolbar-buttons">
          <input
            className="schedule-name-input"
            type="text"
            value={scheduleName}
            onChange={(event) => setScheduleName(event.target.value)}
            placeholder="Nombre del horario"
            aria-label="Nombre del horario"
            maxLength={60}
          />
          <div className="counter" aria-live="polite">
            <span>
              Horas: <strong>{hourCount}</strong> / {MAX_HOURS}
            </span>
            {hourCount >= MAX_HOURS && <span className="counter-note">Máximo alcanzado</span>}
          </div>
          <button
            type="button"
            className="button button-add"
            onClick={addHour}
            disabled={hourCount >= MAX_HOURS}
          >
            + Añadir hora
          </button>
          <button
            type="button"
            className="button button-remove"
            onClick={removeHour}
            disabled={hourCount <= 1}
          >
            − Quitar hora
          </button>
          <button
            type="button"
            className="button button-clear"
            onClick={() => setIsClearModalOpen(true)}
          >
            <svg
              className="button-icon"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="m4 18 8-8m-5 10 9-9m-6 11 9-9M3 20l3 1 1-3-3-1-1 3Zm8-11 3-3 5 5-3 3-5-5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="m13 5 2-2 6 6-2 2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Limpiar
          </button>
        </div>
      </section>

      <main className="table-wrapper">
        <table
          className="w-full table-fixed border-separate border-spacing-1.5"
          style={{ '--schedule-rows': schedule.hours.length } as React.CSSProperties}
          aria-label="Horario semanal"
        >
          <colgroup>
            <col className="w-24" />
            {DAYS.map((day) => (
              <col key={day} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th
                scope="col"
                rowSpan={2}
                className="rounded-xl border border-[#b9952d] bg-[#d4af37] p-1.5 align-middle"
              >
                <div className="grid min-h-[76px] place-items-center rounded-lg border border-[#b9952d] bg-[#d4af37] px-2 text-xs font-bold uppercase tracking-wider text-white">
                  Hora
                </div>
              </th>
              <th scope="colgroup" colSpan={DAYS.length} className="rounded-xl bg-[#2a9d8f] p-1.5">
                <div className="grid h-[30px] place-items-center rounded-lg border border-[#208276] text-xs font-bold uppercase tracking-wider text-white">
                  Día
                </div>
              </th>
            </tr>
            <tr>
              {DAYS.map((day, col) => (
                <th scope="col" key={day} className="day-header rounded-xl bg-[#2a9d8f] p-1.5">
                  <div className={`day-label${col === todayIndex ? ' today' : ''}`}>
                    <span>{day}</span>
                    {col === todayIndex && <span className="today-badge">Hoy</span>}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {schedule.hours.map((hour, row) => (
              <tr key={row}>
                <th scope="row" className="rounded-xl bg-[#d4af37] p-1.5">
                  <input
                    className={`hour-input${row % 2 === 1 ? ' hour-input-even' : ''}`}
                    type="text"
                    value={hour}
                    onChange={(event) => updateHour(row, event.target.value)}
                    aria-label={`Hora de la fila ${row + 1}`}
                    placeholder="Hora"
                  />
                </th>
                {DAYS.map((day, col) => (
                  <td key={day} className={`activity-cell${row % 2 === 1 ? ' even' : ''}`}>
                    <textarea
                      className="activity-input"
                      rows={1}
                      wrap="soft"
                      value={schedule.cells[row][col]}
                      onChange={(event) => updateCell(row, col, event.target.value)}
                      aria-label={`${hour || `fila ${row + 1}`}, ${day}`}
                      placeholder="Escribe aquí…"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </main>

      <footer className="footer">
        <PawIcon />
        <span>Haz clic en cualquier casilla para escribir. Puedes editar las horas.</span>
      </footer>

      {isClearModalOpen && (
        <div className="modal-backdrop">
          <section
            className="confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="clear-modal-title"
            aria-describedby="clear-modal-description"
          >
            <h2 id="clear-modal-title">Limpiar horario</h2>
            <p id="clear-modal-description">
              ¿Quieres borrar todas las actividades de las casillas?
            </p>
            <div className="confirm-modal-actions">
              <button
                type="button"
                className="button button-cancel"
                onClick={() => setIsClearModalOpen(false)}
              >
                Cancelar
              </button>
              <button type="button" className="button button-clear" onClick={clearCells}>
                Limpiar
              </button>
            </div>
          </section>
        </div>
      )}

      {isSaveModalOpen && (
        <div className="modal-backdrop">
          <section
            className="confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="save-modal-title"
            aria-describedby="save-modal-description"
          >
            <h2 id="save-modal-title">{isEditing ? 'Guardar cambios' : 'Guardar horario'}</h2>
            <p id="save-modal-description">
              {isEditing
                ? '¿Quieres guardar los cambios y volver a la lista de horarios?'
                : '¿Quieres guardar el horario y volver a la lista de horarios?'}
            </p>
            <div className="confirm-modal-actions">
              <button
                type="button"
                className="button button-cancel"
                onClick={() => setIsSaveModalOpen(false)}
              >
                Seguir editando
              </button>
              <button type="button" className="button save-confirm-button" onClick={saveScheduleAndReturn}>
                {isEditing ? 'Guardar cambios' : 'Guardar y volver'}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default HorarioPage
