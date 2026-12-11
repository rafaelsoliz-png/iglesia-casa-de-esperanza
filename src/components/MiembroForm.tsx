import { useState, type ChangeEvent, type FormEvent } from 'react'
import { ESTADOS, MINISTERIOS, type Errores, type Miembro, type MiembroInput } from '../types'
import { hoy, validarMiembro } from '../utils/validaciones'
import { CampoSelect, CampoTexto } from './Campo'

const VACIO: MiembroInput = {
  nombre: '',
  email: '',
  telefono: '',
  ciudad: '',
  ministerio: 'Alabanza',
  fechaIngreso: '',
  estado: 'Nuevo',
}

interface Props {
  inicial: Miembro | null
  guardando: boolean
  onGuardar: (datos: MiembroInput) => void
  onCancelar: () => void
}

/** Formulario único para crear y editar miembros. */
export default function MiembroForm({ inicial, guardando, onGuardar, onCancelar }: Props) {
  const [datos, setDatos] = useState<MiembroInput>(() => (inicial ? { ...inicial } : VACIO))
  const [errores, setErrores] = useState<Errores<MiembroInput>>({})

  function cambiar(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target
    setDatos((d) => ({ ...d, [name]: value }))
    setErrores((er) => ({ ...er, [name]: undefined }))
  }

  function enviar(e: FormEvent) {
    e.preventDefault()
    const nuevosErrores = validarMiembro(datos)
    setErrores(nuevosErrores)
    const primero = Object.keys(nuevosErrores)[0]
    if (primero) {
      document.getElementById(primero)?.focus()
      return
    }
    onGuardar({
      ...datos,
      nombre: datos.nombre.trim(),
      email: datos.email.trim(),
      telefono: datos.telefono.trim(),
      ciudad: datos.ciudad.trim(),
    })
  }

  const comun = (campo: keyof MiembroInput) => ({
    id: campo,
    value: datos[campo],
    error: errores[campo],
    onChange: cambiar,
  })

  return (
    <form onSubmit={enviar} noValidate>
      <div className="form-grid">
        <CampoTexto {...comun('nombre')} etiqueta="Nombre completo" maxLength={60} autoComplete="name" />
        <CampoTexto {...comun('email')} etiqueta="Correo electrónico" type="email" maxLength={80} />
        <CampoTexto {...comun('telefono')} etiqueta="Celular" type="tel" inputMode="tel" maxLength={13} />
        <CampoTexto {...comun('ciudad')} etiqueta="Ciudad" maxLength={40} />
        <CampoSelect {...comun('ministerio')} etiqueta="Ministerio" opciones={MINISTERIOS} />
        <CampoSelect {...comun('estado')} etiqueta="Estado" opciones={ESTADOS} />
        <CampoTexto {...comun('fechaIngreso')} etiqueta="Fecha de ingreso" type="date" max={hoy()} />
      </div>
      <div className="acciones">
        <button type="button" className="btn btn-secundario" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className="btn" disabled={guardando}>
          {guardando ? 'Guardando...' : inicial ? 'Guardar cambios' : 'Registrar miembro'}
        </button>
      </div>
    </form>
  )
}
