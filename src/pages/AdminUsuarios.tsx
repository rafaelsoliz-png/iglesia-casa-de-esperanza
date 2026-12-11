import { useEffect, useState } from 'react'
import Alerta from '../components/Alerta'
import Seo from '../components/Seo'
import Spinner from '../components/Spinner'
import { mensajeDeError } from '../services/http'
import { listarUsuarios } from '../services/usuariosService'
import type { Usuario } from '../types'

export default function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    listarUsuarios()
      .then(setUsuarios)
      .catch((e: unknown) => setError(mensajeDeError(e)))
      .finally(() => setCargando(false))
  }, [])

  return (
    <div className="contenedor">
      <Seo titulo="Usuarios del sistema" descripcion="Usuarios y roles del sistema, visible solo para administradores." />
      <h1>Usuarios del sistema</h1>
      <p>Sección exclusiva del administrador.</p>
      <section className="panel" aria-label="Lista de usuarios">
        {cargando && <Spinner texto="Cargando usuarios..." />}
        {error && <Alerta tipo="error" texto={error} />}
        {!cargando && !error && (
          <div className="tabla-contenedor">
            <table className="tabla">
              <caption className="solo-lector">Usuarios y sus roles</caption>
              <thead>
                <tr>
                  <th scope="col">Nombre</th>
                  <th scope="col">Usuario</th>
                  <th scope="col">Correo</th>
                  <th scope="col">Rol</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((u) => (
                  <tr key={u.id}>
                    <td data-label="Nombre">{u.nombre}</td>
                    <td data-label="Usuario">{u.username}</td>
                    <td data-label="Correo">{u.email}</td>
                    <td data-label="Rol">
                      <span className={`etiqueta ${u.rol === 'admin' ? 'etiqueta-activo' : 'etiqueta-nuevo'}`}>
                        {u.rol === 'admin' ? 'Administrador' : 'Invitado'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
