import './ajustes.css'

interface AjustesPageProps {
  onBack: () => void
}

export default function AjustesPage({ onBack }: AjustesPageProps): React.JSX.Element {
  return (
    <main className="ajustes-page">
      <section className="ajustes-card">
        <p className="ajustes-eyebrow">Hora del Horario</p>
        <h1 className="ajustes-title">Ajustes</h1>
        <p className="ajustes-text">
          Tu horario y tu checklist se guardan localmente en este equipo. No se envían datos a
          servidores externos.
        </p>
        <button type="button" className="button button-primary ajustes-back" onClick={onBack}>
          Volver al inicio
        </button>
      </section>
    </main>
  )
}
