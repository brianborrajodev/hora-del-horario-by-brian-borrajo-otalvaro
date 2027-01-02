import { useState } from 'react'
import SchedulesCatIllustration from '../components/SchedulesCatIllustration'
import PawIcon from '../components/PawIcon'
import {
  countFilledCells,
  deleteSchedule,
  formatUpdatedAt,
  getMainScheduleId,
  listSchedules,
  setMainScheduleId,
  type SavedSchedule
} from '../schedules'
import './mis-horarios.css'

interface MisHorariosPageProps {
  onBack: () => void
  onCreate: () => void
  onOpen: (id: string) => void
}

export default function MisHorariosPage({
  onBack,
  onCreate,
  onOpen
}: MisHorariosPageProps): React.JSX.Element {
  const [schedules, setSchedules] = useState<SavedSchedule[]>(() => listSchedules())
  const [mainId, setMainId] = useState<string | null>(() => getMainScheduleId())
  const [pendingDelete, setPendingDelete] = useState<SavedSchedule | null>(null)

  const handleDelete = (): void => {
    if (!pendingDelete) return
    setSchedules(deleteSchedule(pendingDelete.id))
    setMainId(getMainScheduleId())
    setPendingDelete(null)
  }

  const handleSetMain = (id: string): void => {
    setMainScheduleId(id)
    setMainId(id)
  }

  return (
    <div className="app mis-horarios-app">
      <header className="header mis-horarios-header">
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
          <SchedulesCatIllustration size={112} />
        </div>
        <div className="header-text">
          <p className="eyebrow mis-horarios-eyebrow">Tu colección</p>
          <h1>Mis horarios</h1>
          <p className="subtitle">Aquí están todos los horarios que has creado.</p>
        </div>
        <button type="button" className="button button-add mis-horarios-create" onClick={onCreate}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
            <path
              d="M12 5v14M5 12h14"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          <span>Crear nuevo horario</span>
        </button>
      </header>

      <main className="mis-horarios-content" aria-label="Lista de horarios guardados">
        {schedules.length === 0 ? (
          <section className="mis-horarios-empty">
            <div className="mis-horarios-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="34" height="34" fill="none">
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="16"
                  rx="2.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M16 3v4M8 3v4M3 10h18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M9 14h2m2 0h2M9 17h2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h2>No tienes horarios todavía</h2>
            <p>
              Crea tu primer horario para organizar tu semana. Cuando lo guardes, aparecerá aquí.
            </p>
            <button type="button" className="button button-add mis-horarios-empty-cta" onClick={onCreate}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
              <span>Crear mi primer horario</span>
            </button>
          </section>
        ) : (
          <>
            <div className="mis-horarios-toolbar">
              <p className="mis-horarios-count">
                <strong>{schedules.length}</strong>{' '}
                {schedules.length === 1 ? 'horario guardado' : 'horarios guardados'}
              </p>
              <p className="mis-horarios-toolbar-hint">Haz clic en un horario para abrirlo.</p>
            </div>

            <ul className="mis-horarios-grid">
              {schedules.map((schedule) => {
                const filled = countFilledCells(schedule.data)
                const name = schedule.name.trim() || 'Horario sin nombre'
                const isMain = schedule.id === mainId
                return (
                  <li key={schedule.id} className={`mis-horarios-card${isMain ? ' is-main' : ''}`}>
                    <button
                      type="button"
                      className="mis-horarios-card-open"
                      onClick={() => onOpen(schedule.id)}
                      aria-label={`Abrir horario ${name}`}
                    >
                      <div className="mis-horarios-card-top">
                        <span className="mis-horarios-card-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                            <rect
                              x="3"
                              y="5"
                              width="18"
                              height="16"
                              rx="2.5"
                              stroke="currentColor"
                              strokeWidth="1.8"
                            />
                            <path
                              d="M16 3v4M8 3v4M3 10h18"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                        <div className="mis-horarios-card-badges">
                          <span className="mis-horarios-card-badge">
                            {schedule.data.hours.length}{' '}
                            {schedule.data.hours.length === 1 ? 'hora' : 'horas'}
                          </span>
                        </div>
                      </div>

                      <h2 className="mis-horarios-card-name">{name}</h2>

                      <div className="mis-horarios-card-meta">
                        <span className="mis-horarios-card-meta-item">
                          <svg
                            viewBox="0 0 24 24"
                            width="14"
                            height="14"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M8 7V3m8 4V3M4 9h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                            />
                          </svg>
                          <span>Actualizado: {formatUpdatedAt(schedule.updatedAt)}</span>
                        </span>
                        <span className="mis-horarios-card-meta-item">
                          <svg
                            viewBox="0 0 24 24"
                            width="14"
                            height="14"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="m9 11 2 2 4-5M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span>
                            {filled} {filled === 1 ? 'actividad' : 'actividades'}
                          </span>
                        </span>
                      </div>

                      <span className="mis-horarios-card-cta">
                        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
                          <path
                            d="M4 20h4l10.2-10.2a1 1 0 0 0 0-1.4l-2.6-2.6a1 1 0 0 0-1.4 0L4 16v4Z"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinejoin="round"
                          />
                          <path
                            d="m12.5 7.5 4 4"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span>Ver y editar horario</span>
                      </span>
                    </button>

                    <div className="mis-horarios-card-actions">
                      {isMain ? (
                        <span className="mis-horarios-main-indicator" aria-label="Este es el horario principal">
                          <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                            <path d="M12 2.8 14.9 8.7l6.5.9-4.7 4.6 1.1 6.5L12 17.7 6.2 20.7l1.1-6.5L2.6 9.6l6.5-.9L12 2.8Z" />
                          </svg>
                          <span>Horario principal</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          className="mis-horarios-set-main-button"
                          onClick={() => handleSetMain(schedule.id)}
                          aria-label={`Hacer principal ${name}`}
                          title="Hacer principal"
                        >
                          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
                            <path
                              d="M12 3.5 14.7 9l6 .9-4.3 4.2 1 6-5.4-2.9L6.6 20l1-6L3.3 9.9l6-.9L12 3.5Z"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span>Hacer principal</span>
                        </button>
                      )}
                      <button
                        type="button"
                        className="mis-horarios-delete-button"
                        onClick={() => setPendingDelete(schedule)}
                        aria-label={`Eliminar horario ${name}`}
                        title="Eliminar horario"
                      >
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                          <path
                            d="M4 7h16M9 7V5h6v2M7 7l1 12h8l1-12"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>Eliminar</span>
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </main>

      <footer className="footer">
        <PawIcon />
        <span>Tus horarios se guardan solo en este equipo.</span>
      </footer>

      {pendingDelete && (
        <div className="modal-backdrop">
          <section
            className="confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-schedule-title"
            aria-describedby="delete-schedule-description"
          >
            <h2 id="delete-schedule-title">Eliminar horario</h2>
            <p id="delete-schedule-description">
              ¿Quieres eliminar “{pendingDelete.name.trim() || 'Horario sin nombre'}”? Esta acción no
              se puede deshacer.
            </p>
            <div className="confirm-modal-actions">
              <button type="button" className="button button-cancel" onClick={() => setPendingDelete(null)}>
                Cancelar
              </button>
              <button type="button" className="button button-remove" onClick={handleDelete}>
                Eliminar
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
