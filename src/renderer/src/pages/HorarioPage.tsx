import { useEffect, useState } from 'react'
import CatIllustration from '../components/CatIllustration'
import PawIcon from '../components/PawIcon'

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
const MAX_COLUMNS = 10
const INITIAL_COLUMNS = 5
const STORAGE_KEY = 'hora-del-horario:schedule:v1'

interface Schedule {
  headers: string[]
  cells: string[][]
}

function createInitialSchedule(): Schedule {
  return {
    headers: Array.from(
      { length: INITIAL_COLUMNS },
      (_, i) => `${String(8 + i).padStart(2, '0')}:00`
    ),
    cells: DAYS.map(() => Array<string>(INITIAL_COLUMNS).fill(''))
  }
}

function loadSchedule(): Schedule {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createInitialSchedule()

    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return createInitialSchedule()
    const { headers, cells } = parsed as Partial<Schedule>
    if (!Array.isArray(headers) || !Array.isArray(cells)) return createInitialSchedule()
    if (headers.length < 1 || headers.length > MAX_COLUMNS) return createInitialSchedule()
    if (cells.length !== DAYS.length) return createInitialSchedule()
    if (!cells.every((row) => Array.isArray(row) && row.length === headers.length)) {
      return createInitialSchedule()
    }
    if (!headers.every((h) => typeof h === 'string')) return createInitialSchedule()
    if (!cells.every((row) => row.every((cell) => typeof cell === 'string'))) {
      return createInitialSchedule()
    }

    return { headers, cells }
  } catch {
    return createInitialSchedule()
  }
}

function nextHourLabel(headers: string[]): string {
  const last = headers[headers.length - 1]
  const match = /^(\d{1,2}):(\d{2})$/.exec(last ?? '')
  if (match) {
    const hour = (Number(match[1]) + 1) % 24
    return `${String(hour).padStart(2, '0')}:${match[2]}`
  }
  return `${String(8 + headers.length).padStart(2, '0')}:00`
}

function HorarioPage(): React.JSX.Element {
  const [schedule, setSchedule] = useState<Schedule>(loadSchedule)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(schedule))
  }, [schedule])

  const columnCount = schedule.headers.length
  const todayIndex = (new Date().getDay() + 6) % 7

  const addColumn = (): void => {
    setSchedule((prev) => {
      if (prev.headers.length >= MAX_COLUMNS) return prev
      return {
        headers: [...prev.headers, nextHourLabel(prev.headers)],
        cells: prev.cells.map((row) => [...row, ''])
      }
    })
  }

  const removeColumn = (): void => {
    setSchedule((prev) => {
      if (prev.headers.length <= 1) return prev
      return {
        headers: prev.headers.slice(0, -1),
        cells: prev.cells.map((row) => row.slice(0, -1))
      }
    })
  }

  const updateHeader = (col: number, value: string): void => {
    setSchedule((prev) => ({
      ...prev,
      headers: prev.headers.map((header, i) => (i === col ? value : header))
    }))
  }

  const updateCell = (day: number, col: number, value: string): void => {
    setSchedule((prev) => ({
      ...prev,
      cells: prev.cells.map((row, r) =>
        row.map((cell, c) => (r === day && c === col ? value : cell))
      )
    }))
  }

  const clearCells = (): void => {
    if (!window.confirm('¿Borrar todas las actividades del horario?')) return
    setSchedule((prev) => ({
      ...prev,
      cells: prev.cells.map((row) => row.map(() => ''))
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
            onClick={addColumn}
            disabled={columnCount >= MAX_COLUMNS}
          >
            + Añadir columna
          </button>
          <button
            type="button"
            className="button"
            onClick={removeColumn}
            disabled={columnCount <= 1}
          >
            − Quitar columna
          </button>
          <button type="button" className="button button-ghost" onClick={clearCells}>
            Limpiar
          </button>
        </div>
        <span className="counter" aria-live="polite">
          Columnas: <strong>{columnCount}</strong> / {MAX_COLUMNS}
          {columnCount >= MAX_COLUMNS && <span className="counter-note"> · Máximo alcanzado</span>}
        </span>
      </section>

      <main className="table-wrapper">
        <table
          className="schedule-table"
          style={{ minWidth: 150 + columnCount * 124 }}
          aria-label="Horario semanal"
        >
          <thead>
            <tr>
              <th scope="col" className="day-header">
                Día
              </th>
              {schedule.headers.map((header, col) => (
                <th scope="col" key={col} className="slot-header">
                  <input
                    className="slot-input"
                    type="text"
                    value={header}
                    onChange={(e) => updateHeader(col, e.target.value)}
                    aria-label={`Hora de la columna ${col + 1}`}
                    placeholder="Hora"
                  />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAYS.map((day, row) => (
              <tr key={day} className={row === todayIndex ? 'today' : undefined}>
                <th scope="row" className="day-cell">
                  <span className="day-name">{day}</span>
                  {row === todayIndex && <span className="today-badge">Hoy</span>}
                </th>
                {schedule.cells[row].map((cell, col) => (
                  <td key={col} className="activity-cell">
                    <input
                      className="activity-input"
                      type="text"
                      value={cell}
                      onChange={(e) => updateCell(row, col, e.target.value)}
                      aria-label={`${day}, ${schedule.headers[col] || `columna ${col + 1}`}`}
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
