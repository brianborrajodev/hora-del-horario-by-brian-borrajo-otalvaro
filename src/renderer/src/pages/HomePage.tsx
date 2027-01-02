import { getMainSchedule } from '../schedules'
import './home.css'

interface HomePageProps {
  onCreateSchedule: () => void
  onOpenSchedules: () => void
  onOpenSettings: () => void
}

export default function HomePage({
  onCreateSchedule,
  onOpenSchedules,
  onOpenSettings
}: HomePageProps): React.JSX.Element {
  const mainSchedule = getMainSchedule()
  const mainName = mainSchedule?.name.trim() || (mainSchedule ? 'Horario sin nombre' : null)

  return (
    <main className="home-page">
      <div className="home-stage">
        <div className="home-header">
          <h1 className="home-title">¡Hora del horario!</h1>
        </div>

        <button type="button" className="home-action home-action-left" onClick={onCreateSchedule}>
          <span className="home-action-add" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </span>
          <span className="home-action-strong">Crear nuevo horario</span>
        </button>

        <button type="button" className="home-action home-action-right" onClick={onOpenSettings}>
          <svg
            className="home-settings-icon"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M19.14 12.94a7.5 7.5 0 0 0 .05-.94 7.5 7.5 0 0 0-.05-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.3 7.3 0 0 0-1.63-.94l-.36-2.54a.5.5 0 0 0-.5-.42h-3.84a.5.5 0 0 0-.5.42l-.36 2.54a7.3 7.3 0 0 0-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.65 8.84a.5.5 0 0 0 .12.64L4.8 11.06a7.5 7.5 0 0 0-.05.94 7.5 7.5 0 0 0 .05.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .6.22l2.39-.96c.5.39 1.05.71 1.63.94l.36 2.54a.5.5 0 0 0 .5.42h3.84a.5.5 0 0 0 .5-.42l.36-2.54a7.3 7.3 0 0 0 1.63-.94l2.39.96a.5.5 0 0 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58ZM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z" />
          </svg>
          <span>Ajustes</span>
        </button>

        <button type="button" className="home-action home-action-schedule" onClick={onOpenSchedules}>
          <svg
            className="home-schedule-icon"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
          </svg>
          <span>Mis horarios</span>
        </button>

        <div className={`home-main-schedule${mainName ? ' has-main' : ''}`} aria-live="polite">
          <div className="home-main-schedule-pill">
            <span className="home-main-schedule-icon-wrap" aria-hidden="true">
              <svg
                className="home-main-schedule-icon"
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill={mainName ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M12 3.5 14.7 9l6 .9-4.3 4.2 1 6-5.4-2.9L6.6 20l1-6L3.3 9.9l6-.9L12 3.5Z" />
              </svg>
            </span>
            <span className="home-main-schedule-label">Horario principal:</span>
            <span className="home-main-schedule-name">{mainName ?? 'Ninguno seleccionado'}</span>
          </div>
        </div>

        <div className="home-footer">
          <p className="home-tagline">Organiza tus días</p>
          <p className="home-copyright">© Todos los derechos reservados Brian Borrajo Otalvaro</p>
        </div>
      </div>
    </main>
  )
}
