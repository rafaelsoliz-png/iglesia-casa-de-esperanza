import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { PATHS } from '../routes/paths'

export default function NotFound() {
  return (
    <div className="contenedor no-encontrado">
      <Seo titulo="Página no encontrada" descripcion="La página que buscas no existe." />
      <p className="codigo" aria-hidden="true">
        404
      </p>
      <h1>Página no encontrada</h1>
      <p>La dirección que escribiste no existe o fue movida.</p>
      <Link to={PATHS.inicio} className="btn">
        Volver al inicio
      </Link>
    </div>
  )
}
