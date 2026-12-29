import { useEffect, useState } from 'react'
import CatIllustration from '../components/CatIllustration'
import PawIcon from '../components/PawIcon'

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
const MAX_HOURS = 10
const INITIAL_HOURS = 5
const STORAGE_KEY = 'hora-del-horario:schedule:v2'
const LEGACY_STORAGE_KEY = 'hora-del-horario:schedule:v1'

interface Schedule {
  hours: string[]
  cells: string[][] // cells[fila de hora][columna de día]
}

function createInitialSchedule(): Schedule {
  return {
    hours: Array.from({ length: INITIAL_HOURS }, (_, i) => `${String(8 + i).padStart(2, '0')}:00`),
    cells: Array.from({ length: INITIAL_HOURS }, () => Array<string>(DAYS.length).fill(''))
  }
}

function isValidSchedule(
  value: unknown,
  dayRows: boolean
): value is {
  hours: string[]
  cells: string[][]
} {
  if (typeof value !== 'object' || value === null) return false
  const { hours, cells } = value as Partial<Schedule>
  if (!Array.isArray(hours) || !Array.isArray(cells)) return false
  if (hours.length < 1 || hours.length > MAX_HOURS) return false
  if (!hours.every((h) => typeof h === 'string')) return false
  if (cells.length !== (dayRows ? DAYS.length : hours.length)) return false
  const rowLength = dayRows ? hours.length : DAYS.length
  return cells.every(
    (row) =>
      Array.isArray(row) && row.length === rowLength && row.every((c) => typeof c === 'string')
  )
}

function loadSchedule(): Schedule {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (isValidSchedule(parsed, false)) return parsed
      return createInitialSchedule()
    }

    // Migra un horario guardado con la disposición anterior (días en filas).
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY)
    if (legacyRaw) {
      const parsed: unknown = JSON.parse(legacyRaw)
      if (typeof parsed === 'object' && parsed !== null) {
        const { headers, cells } = parsed as { headers?: unknown; cells?: unknown }
        const legacy = { hours: headers, cells }
        if (isValidSchedule(legacy, true)) {
          const hours = legacy.hours
          const migratedCells = Array.from({ length: hours.length }, (_, h) =>
            DAYS.map((_, d) => legacy.cells[d][h])
          )
          return { hours, cells: migratedCells }
        }
      }
    }
  } catch {
    return createInitialSchedule()
  }
  return createInitialSchedule()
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

function HorarioPage(): React.JSX.Element {
  const [schedule, setSchedule] = useState<Schedule>(loadSchedule)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(schedule))
  }, [schedule])

  const hourCount = schedule.hours.length
  const todayIndex = (new Date().getDay() + 6) % 7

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
    if (!window.confirm('¿Borrar todas las actividades del horario?')) return
    setSchedule((prev) => ({
      ...prev,
      cells: prev.cells.map((cells) => cells.map(() => ''))
    }))
  }

  return (
    <div className="app">
      <header className="header">
        <CatIllustration size={112} />
        <div className="header-text">
          <p className="eyebrow">Gato común europeo</p>
          <h1>Mi horario</h1>
          <p className="subtitle">Organiza tus días con calma, como un gato al sol.</p>
        </div>
        <div className="save-hint">
          <PawIcon />
          <span>Guardado automático</span>
        </div>
      </header>

      <section className="toolbar" aria-label="Controles del horario">
        <div className="toolbar-buttons">
          <button
            type="button"
            className="button button-primary"
            onClick={addHour}
            disabled={hourCount >= MAX_HOURS}
          >
            + Añadir hora
          </button>
          <button type="button" className="button" onClick={removeHour} disabled={hourCount <= 1}>
            − Quitar hora
          </button>
          <button type="button" className="button button-ghost" onClick={clearCells}>
            Limpiar
          </button>
        </div>
        <span className="counter" aria-live="polite">
          Horas: <strong>{hourCount}</strong> / {MAX_HOURS}
          {hourCount >= MAX_HOURS && <span className="counter-note"> · Máximo alcanzado</span>}
        </span>
      </section>

      <main className="table-wrapper">
        <table
          className="schedule-table"
          style={{ minWidth: 112 + DAYS.length * 128 }}
          aria-label="Horario semanal"
        >
          <thead>
            <tr>
              <th scope="col" className="corner-header">
                Hora
              </th>
              {DAYS.map((day, col) => (
                <th
                  scope="col"
                  key={day}
                  className={`day-header${col === todayIndex ? ' today' : ''}`}
                >
                  <span className="day-label">
                    <span>{day}</span>
                    {col === todayIndex && <span className="today-badge">Hoy</span>}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {schedule.hours.map((hour, row) => (
              <tr key={row}>
                <th scope="row" className="hour-cell">
                  <input
                    className="hour-input"
                    type="text"
                    value={hour}
                    onChange={(e) => updateHour(row, e.target.value)}
                    aria-label={`Hora de la fila ${row + 1}`}
                    placeholder="Hora"
                  />
                </th>
                {DAYS.map((day, col) => (
                  <td key={day} className="activity-cell">
                    <input
                      className="activity-input"
                      type="text"
                      value={schedule.cells[row][col]}
                      onChange={(e) => updateCell(row, col, e.target.value)}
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
    </div>
  )
}

export default HorarioPage
