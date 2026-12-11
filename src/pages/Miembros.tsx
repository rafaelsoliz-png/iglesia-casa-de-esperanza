import AccesoDenegado from '../components/AccesoDenegado'
import Alerta from '../components/Alerta'
import MiembrosTabla from '../components/MiembrosTabla'
import Seo from '../components/Seo'
import Spinner from '../components/Spinner'
import { useMiembros } from '../hooks/useMiembros'

/** Vista del invitado: solo lectura. */
export default function Miembros() {
  const { miembros, cargando, error, recargar } = useMiembros()

  return (
    <div className="contenedor">
      <Seo titulo="Miembros" descripcion="Consulta de miembros de la Iglesia Casa de Esperanza (solo lectura)." />
      <AccesoDenegado />
      <div className="titulo-pagina">
        <h1>Miembros de la iglesia</h1>
        <span className="etiqueta etiqueta-nuevo">Modo solo lectura</span>
      </div>
      <section className="panel" aria-label="Lista de miembros">
        {cargando ? (
          <Spinner texto="Cargando miembros..." />
        ) : error ? (
          <>
            <Alerta tipo="error" texto={error} />
            <button type="button" className="btn" onClick={recargar}>
              Reintentar
            </button>
          </>
        ) : (
          <MiembrosTabla miembros={miembros} />
        )}
      </section>
    </div>
  )
}
