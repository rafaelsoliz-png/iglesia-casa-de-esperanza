import { useState } from 'react'
import { MINISTERIOS, type Miembro } from '../types'

interface Props {
  miembros: Miembro[]
  // Si no se pasan acciones, la tabla es de solo lectura (rol invitado).
  onEditar?: (m: Miembro) => void
  onEliminar?: (m: Miembro) => void
}

const normalizar = (t: string) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export default function MiembrosTabla({ miembros, onEditar, onEliminar }: Props) {
  const [busqueda, setBusqueda] = useState('')
  const [ministerio, setMinisterio] = useState('')
  const editable = Boolean(onEditar || onEliminar)

  const filtrados = miembros.filter(
    (m) =>
      (!ministerio || m.ministerio === ministerio) &&
      normalizar(`${m.nombre} ${m.email} ${m.ciudad}`).includes(normalizar(busqueda.trim())),
  )

  return (
    <>
      <div className="filtros" role="search">
        <div className="campo">
          <label htmlFor="busqueda">Buscar</label>
          <input
            id="busqueda"
            type="search"
            placeholder="Nombre, correo o ciudad"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <div className="campo">
          <label htmlFor="filtro-ministerio">Ministerio</label>
          <select id="filtro-ministerio" value={ministerio} onChange={(e) => setMinisterio(e.target.value)}>
            <option value="">Todos</option>
            {MINISTERIOS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      <p className="contador" aria-live="polite">
        {filtrados.length} de {miembros.length} miembros
      </p>

      {filtrados.length === 0 ? (
        <p>No hay miembros que coincidan.</p>
      ) : (
        <div className="tabla-contenedor">
          <table className="tabla">
            <caption className="solo-lector">Miembros de la iglesia</caption>
            <thead>
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col">Correo</th>
                <th scope="col">Celular</th>
                <th scope="col">Ciudad</th>
                <th scope="col">Ministerio</th>
                <th scope="col">Ingreso</th>
                <th scope="col">Estado</th>
                {editable && <th scope="col">Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {filtrados.map((m) => (
                <tr key={m.id}>
                  <td data-label="Nombre">{m.nombre}</td>
                  <td data-label="Correo">{m.email}</td>
                  <td data-label="Celular">{m.telefono}</td>
                  <td data-label="Ciudad">{m.ciudad}</td>
                  <td data-label="Ministerio">{m.ministerio}</td>
                  <td data-label="Ingreso">{m.fechaIngreso.split('-').reverse().join('/')}</td>
                  <td data-label="Estado">
                    <span className={`etiqueta etiqueta-${m.estado.toLowerCase()}`}>{m.estado}</span>
                  </td>
                  {editable && (
                    <td data-label="Acciones">
                      <div className="acciones-fila">
                        <button type="button" className="btn btn-chico" onClick={() => onEditar?.(m)} aria-label={`Editar a ${m.nombre}`}>
                          Editar
                        </button>
                        <button type="button" className="btn btn-chico btn-peligro" onClick={() => onEliminar?.(m)} aria-label={`Eliminar a ${m.nombre}`}>
                          Eliminar
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
