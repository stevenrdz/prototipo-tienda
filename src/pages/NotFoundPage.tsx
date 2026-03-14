import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="empty-state">
      <h1>404</h1>
      <p>La pagina que buscas no existe o fue movida.</p>
      <Link className="primary-button" to="/">
        Volver al inicio
      </Link>
    </div>
  )
}
