import { useState } from 'react'
import AccesoDenegado from '../components/AccesoDenegado'
import Alerta from '../components/Alerta'
import MiembroForm from '../components/MiembroForm'
import MiembrosTabla from '../components/MiembrosTabla'
import Modal from '../components/Modal'
import Seo from '../components/Seo'
import Spinner from '../components/Spinner'
import { useAuth } from '../hooks/useAuth'
import { useMiembros } from '../hooks/useMiembros'
import { mensajeDeError } from '../services/http'
import { actualizarMiembro, crearMiembro, eliminarMiembro, restaurarDatos } from '../services/miembrosService'
import type { Aviso, Miembro, MiembroInput } from '../types'

export default function AdminMiembros() {
  const { token } = useAuth()
  const { miembros, setMiembros, cargando, error, recargar } = useMiembros()
  // undefined: formulario cerrado · null: nuevo · Miembro: editando
  const [editando, setEditando] = useState<Miembro | null | undefined>(undefined)
  const [porEliminar, setPorEliminar] = useState<Miembro | null>(null)
  const [procesando, setProcesando] = useState(false)
  const [aviso, setAviso] = useState<Aviso | null>(null)

  async function guardar(datos: MiembroInput) {
    if (!token) return
    setProcesando(true)
    try {
      if (editando) {
        const actualizado = await actualizarMiembro(editando.id, datos, token)
        setMiembros((lista) => lista.map((m) => (m.id === actualizado.id ? actualizado : m)))
        setAviso({ tipo: 'exito', texto: `Se actualizó a ${actualizado.nombre}.` })
      } else {
        const nuevo = await crearMiembro(datos, token)
        setMiembros((lista) => [nuevo, ...lista])
        setAviso({ tipo: 'exito', texto: `Se registró a ${nuevo.nombre}.` })
      }
      setEditando(undefined)
    } catch (e) {
      setEditando(undefined)
      setAviso({ tipo: 'error', texto: `No se pudo guardar: ${mensajeDeError(e)}` })
    } finally {
      setProcesando(false)
    }
  }

  async function confirmarEliminar() {
    if (!token || !porEliminar) return
    setProcesando(true)
    try {
      await eliminarMiembro(porEliminar.id, token)
      setMiembros((lista) => lista.filter((m) => m.id !== porEliminar.id))
      setAviso({ tipo: 'exito', texto: `Se eliminó a ${porEliminar.nombre}.` })
    } catch (e) {
      setAviso({ tipo: 'error', texto: `No se pudo eliminar: ${mensajeDeError(e)}` })
    } finally {
      setPorEliminar(null)
      setProcesando(false)
    }
  }

  function restaurar() {
    restaurarDatos()
    recargar()
    setAviso({ tipo: 'exito', texto: 'Se restauraron los datos originales.' })
  }

  return (
    <div className="contenedor">
      <Seo titulo="Gestionar miembros" descripcion="Panel de administración para registrar, editar y eliminar miembros de la iglesia." />
      <AccesoDenegado />
      <div className="titulo-pagina">
        <h1>Gestión de miembros</h1>
        <div className="acciones-fila">
          <button type="button" className="btn btn-secundario" onClick={restaurar}>
            Restaurar datos
          </button>
          <button type="button" className="btn" onClick={() => setEditando(null)}>
            + Nuevo miembro
          </button>
        </div>
      </div>

      {aviso && <Alerta {...aviso} onCerrar={() => setAviso(null)} />}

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
          <MiembrosTabla miembros={miembros} onEditar={setEditando} onEliminar={setPorEliminar} />
        )}
      </section>

      {editando !== undefined && (
        <Modal titulo={editando ? 'Editar miembro' : 'Nuevo miembro'} onCerrar={() => setEditando(undefined)}>
          <MiembroForm inicial={editando} guardando={procesando} onGuardar={guardar} onCancelar={() => setEditando(undefined)} />
        </Modal>
      )}

      {porEliminar && (
        <Modal titulo="Eliminar miembro" onCerrar={() => setPorEliminar(null)}>
          <p>
            ¿Seguro que deseas eliminar a <strong>{porEliminar.nombre}</strong>?
          </p>
          <div className="acciones">
            <button type="button" className="btn btn-secundario" onClick={() => setPorEliminar(null)}>
              Cancelar
            </button>
            <button type="button" className="btn btn-peligro" onClick={confirmarEliminar} disabled={procesando}>
              {procesando ? 'Eliminando...' : 'Sí, eliminar'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
