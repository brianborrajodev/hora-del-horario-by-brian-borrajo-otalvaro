import { useEffect, useState } from 'react'
import SettingsCatIllustration from '../components/SettingsCatIllustration'
import PawIcon from '../components/PawIcon'
import { DEFAULT_SETTINGS, loadSettings, saveSettings, type AppSettings } from '../settings'
import './ajustes.css'

const SCHEDULE_KEY = 'hora-del-horario:schedule:v2'
const LEGACY_SCHEDULE_KEY = 'hora-del-horario:schedule:v1'
const SCHEDULE_NAME_KEY = 'hora-del-horario:schedule-name:v1'

interface AjustesPageProps {
  onBack: () => void
}

export default function AjustesPage({ onBack }: AjustesPageProps): React.JSX.Element {
  const [settings, setSettings] = useState<AppSettings>(loadSettings)
  const [isClearScheduleModalOpen, setIsClearScheduleModalOpen] = useState(false)
  const [isDeletedModalOpen, setIsDeletedModalOpen] = useState(false)

  const volume = settings.backgroundMusicVolume ?? DEFAULT_SETTINGS.backgroundMusicVolume
  const muted = settings.backgroundMusicMuted ?? DEFAULT_SETTINGS.backgroundMusicMuted

  useEffect(() => {
    saveSettings({
      ...settings,
      backgroundMusicVolume: volume,
      backgroundMusicMuted: muted
    })
  }, [settings, volume, muted])

  const updateSetting = <K extends keyof AppSettings>(key: K, value: AppSettings[K]): void => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const clearScheduleData = (): void => {
    localStorage.removeItem(SCHEDULE_KEY)
    localStorage.removeItem(LEGACY_SCHEDULE_KEY)
    localStorage.removeItem(SCHEDULE_NAME_KEY)
    setIsClearScheduleModalOpen(false)
    setIsDeletedModalOpen(true)
  }

  return (
    <div className="app ajustes-app">
      <header className="header ajustes-header">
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
          <SettingsCatIllustration size={112} />
        </div>
        <div className="header-text">
          <p className="eyebrow ajustes-eyebrow">Configuración</p>
          <h1>Ajustes</h1>
          <p className="subtitle">Personaliza la app a tu ritmo.</p>
        </div>
        <div className="ajustes-header-badge" aria-hidden="true">
          <PawIcon />
          <span>Local y privado</span>
        </div>
      </header>

      <main className="ajustes-content" aria-label="Opciones de configuración">

        <section className="ajustes-section">
          <div className="ajustes-section-header">
            <h2 className="ajustes-section-title">General</h2>
            <p className="ajustes-section-description">Opciones básicas para el día a día.</p>
          </div>

          <div className="ajustes-list">
            <label className="ajustes-item" htmlFor="setting-highlight-today">
              <div className="ajustes-item-text">
                <span className="ajustes-item-label">Resaltar el día actual</span>
                <span className="ajustes-item-help">
                  Muestra la columna de hoy destacada en el horario.
                </span>
              </div>
              <span className="ajustes-toggle">
                <input
                  id="setting-highlight-today"
                  className="ajustes-toggle-input"
                  type="checkbox"
                  checked={settings.highlightToday}
                  onChange={(event) => updateSetting('highlightToday', event.target.checked)}
                />
                <span className="ajustes-toggle-ui" aria-hidden="true" />
              </span>
            </label>

            <label className="ajustes-item" htmlFor="setting-notifications">
              <div className="ajustes-item-text">
                <span className="ajustes-item-label">Notificaciones de tareas</span>
                <span className="ajustes-item-help">
                  Permite avisarte cuando llegue la hora de una tarea programada.
                </span>
              </div>
              <span className="ajustes-toggle">
                <input
                  id="setting-notifications"
                  className="ajustes-toggle-input"
                  type="checkbox"
                  checked={settings.notificationsEnabled}
                  onChange={(event) => updateSetting('notificationsEnabled', event.target.checked)}
                />
                <span className="ajustes-toggle-ui" aria-hidden="true" />
              </span>
            </label>
          </div>
        </section>

        <section className="ajustes-section">
          <div className="ajustes-section-header">
            <h2 className="ajustes-section-title">Sonido</h2>
            <p className="ajustes-section-description">
              Controla el volumen de la música de fondo o silénciala por completo.
            </p>
          </div>

          <div className="ajustes-list">
            <div className="ajustes-item ajustes-item-sound">
              <div className="ajustes-item-text">
                <span className="ajustes-item-label">Música de fondo</span>
                <span className="ajustes-item-help">
                  {muted ? 'Silenciada' : `Volumen: ${volume}%`}
                </span>
              </div>

              <div className="ajustes-sound-controls">
                <span className="ajustes-volume-value">{volume}%</span>

                <input
                  className="ajustes-volume-slider"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={volume}
                  disabled={muted}
                  aria-label="Volumen de la música de fondo"
                  onChange={(event) =>
                    updateSetting('backgroundMusicVolume', Number(event.target.value))
                  }
                />

                <button
                  type="button"
                  className={`button ajustes-mute-button${muted ? ' is-muted' : ''}`}
                  aria-pressed={muted}
                  onClick={() => updateSetting('backgroundMusicMuted', !muted)}
                >
                  {muted ? (
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                      <path
                        d="M11 5 6 9H3v6h3l5 4V5ZM16 9l5 6m0-6-5 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                      <path
                        d="M11 5 6 9H3v6h3l5 4V5Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                  <span>{muted ? 'Silenciada' : 'Silenciar'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="ajustes-section">
          <div className="ajustes-section-header">
            <h2 className="ajustes-section-title">Datos locales</h2>
            <p className="ajustes-section-description">
              Tu horario y tus preferencias se guardan solo en este equipo. No se envían a servidores
              externos.
            </p>
          </div>

          <div className="ajustes-list">
            <div className="ajustes-item ajustes-item-action">
              <div className="ajustes-item-text">
                <span className="ajustes-item-label">Borrar todos los horarios</span>
                <span className="ajustes-item-help">
                  Elimina los horarios guardados y su nombre. No afecta otros ajustes.
                </span>
              </div>
              <button
                type="button"
                className="button button-remove ajustes-danger-button"
                onClick={() => setIsClearScheduleModalOpen(true)}
              >
                Borrar todos los horarios
              </button>
            </div>
          </div>
        </section>

        <section className="ajustes-section">
          <div className="ajustes-section-header">
            <h2 className="ajustes-section-title">Acerca de</h2>
            <p className="ajustes-section-description">Información de la aplicación.</p>
          </div>

          <div className="ajustes-about">
            <div className="ajustes-about-row">
              <span className="ajustes-about-key">Aplicación</span>
              <span className="ajustes-about-value">Hora del Horario</span>
            </div>
            <div className="ajustes-about-row">
              <span className="ajustes-about-key">Desarrollador</span>
              <span className="ajustes-about-value">Brian Borrajo Otalvaro</span>
            </div>
            <div className="ajustes-about-row">
              <span className="ajustes-about-key">Plataforma</span>
              <span className="ajustes-about-value">Escritorio (Windows)</span>
            </div>
            <div className="ajustes-about-row">
              <span className="ajustes-about-key">Almacenamiento</span>
              <span className="ajustes-about-value">Local en este equipo</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <PawIcon />
        <span>Los cambios se guardan automáticamente.</span>
      </footer>

      {isClearScheduleModalOpen && (
        <div className="modal-backdrop">
          <section
            className="confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="clear-schedule-modal-title"
            aria-describedby="clear-schedule-modal-description"
          >
            <h2 id="clear-schedule-modal-title">Borrar todos los horarios</h2>
            <p id="clear-schedule-modal-description">
              ¿Quieres borrar todos los horarios guardados y su nombre? Esta acción no se puede
              deshacer.
            </p>
            <div className="confirm-modal-actions">
              <button
                type="button"
                className="button button-cancel"
                onClick={() => setIsClearScheduleModalOpen(false)}
              >
                Cancelar
              </button>
              <button type="button" className="button button-remove" onClick={clearScheduleData}>
                Borrar todos los horarios
              </button>
            </div>
          </section>
        </div>
      )}

      {isDeletedModalOpen && (
        <div className="modal-backdrop">
          <section
            className="confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="schedule-deleted-modal-title"
            aria-describedby="schedule-deleted-modal-description"
          >
            <h2 id="schedule-deleted-modal-title">Horarios borrados</h2>
            <p id="schedule-deleted-modal-description">
              Se borraron todos los horarios guardados en este equipo.
            </p>
            <div className="confirm-modal-actions">
              <button
                type="button"
                className="button button-primary"
                onClick={() => setIsDeletedModalOpen(false)}
              >
                Aceptar
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
