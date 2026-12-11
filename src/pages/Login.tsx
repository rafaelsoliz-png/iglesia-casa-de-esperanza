import { useState, type FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import Alerta from '../components/Alerta'
import { CampoTexto } from '../components/Campo'
import Seo from '../components/Seo'
import { CUENTAS_DEMO } from '../config'
import { useAuth } from '../hooks/useAuth'
import { panelDe } from '../routes/paths'
import { mensajeDeError } from '../services/http'
import type { Errores } from '../types'
import { validarLogin, type LoginInput } from '../utils/validaciones'

interface EstadoNavegacion {
  desde?: string
  salida?: boolean
}

export default function Login() {
  const { usuario, login } = useAuth()
  const estado = useLocation().state as EstadoNavegacion | null
  const [datos, setDatos] = useState<LoginInput>({ username: '', password: '' })
  const [errores, setErrores] = useState<Errores<LoginInput>>({})
  const [errorServidor, setErrorServidor] = useState('')
  const [enviando, setEnviando] = useState(false)

  // Con sesión activa (recién iniciada o guardada) se va al panel de su rol.
  if (usuario) {
    const destino = estado?.desde ?? panelDe(usuario.rol)
    return <Navigate to={destino} replace />
  }

  function cambiar(campo: keyof LoginInput, valor: string) {
    setDatos((d) => ({ ...d, [campo]: valor }))
    setErrores((e) => ({ ...e, [campo]: undefined }))
  }

  async function enviar(e: FormEvent) {
    e.preventDefault()
    setErrorServidor('')
    const nuevos = validarLogin(datos)
    setErrores(nuevos)
    if (Object.keys(nuevos).length > 0) return

    setEnviando(true)
    try {
      await login(datos.username.trim(), datos.password)
    } catch (err) {
      setErrorServidor(mensajeDeError(err))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="contenedor">
      <Seo titulo="Iniciar sesión" descripcion="Acceso al sistema de gestión de miembros de la Iglesia Casa de Esperanza." />
      <form className="panel login" onSubmit={enviar} noValidate>
        <h1>Iniciar sesión</h1>
        {estado?.salida && <Alerta tipo="exito" texto="Cerraste sesión correctamente." />}
        {errorServidor && <Alerta tipo="error" texto={errorServidor} />}
        <CampoTexto
          id="username"
          etiqueta="Usuario"
          autoComplete="username"
          maxLength={30}
          value={datos.username}
          error={errores.username}
          onChange={(e) => cambiar('username', e.target.value)}
        />
        <CampoTexto
          id="password"
          etiqueta="Contraseña"
          type="password"
          autoComplete="current-password"
          maxLength={50}
          value={datos.password}
          error={errores.password}
          onChange={(e) => cambiar('password', e.target.value)}
        />
        <button type="submit" className="btn" disabled={enviando}>
          {enviando ? 'Ingresando...' : 'Ingresar'}
        </button>

        <fieldset className="demo">
          <legend>Cuentas de demostración</legend>
          {CUENTAS_DEMO.map((c) => (
            <button
              key={c.username}
              type="button"
              className="btn btn-secundario"
              onClick={() => {
                setDatos({ username: c.username, password: c.password })
                setErrores({})
              }}
            >
              {c.etiqueta}
            </button>
          ))}
        </fieldset>
      </form>
    </div>
  )
}
