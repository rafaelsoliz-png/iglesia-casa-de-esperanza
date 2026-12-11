import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import * as auth from '../services/authService'
import { HttpError } from '../services/http'
import type { Sesion, Usuario } from '../types'
import { AuthContext } from './auth'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [sesion, setSesion] = useState<Sesion | null>(null)
  const [salio, setSalio] = useState(false) // true si el usuario cerró la sesión a mano
  const [cargando, setCargando] = useState(() => auth.tokenGuardado() !== null)

  // Persistencia: si hay un token guardado, se valida contra la API al abrir la app.
  useEffect(() => {
    const token = auth.tokenGuardado()
    if (!token) return
    auth
      .obtenerPerfil(token)
      .then((usuario) => setSesion({ token, usuario }))
      .catch((e: unknown) => {
        // Token rechazado: se borra. Si solo falló la red, se conserva para el próximo intento.
        if (e instanceof HttpError && e.status !== 0) auth.cerrarSesion()
      })
      .finally(() => setCargando(false))
  }, [])

  const login = useCallback(async (username: string, password: string): Promise<Usuario> => {
    const nueva = await auth.iniciarSesion(username, password)
    setSalio(false)
    setSesion(nueva)
    return nueva.usuario
  }, [])

  const terminarSesion = useCallback(() => {
    auth.cerrarSesion()
    setSesion(null)
  }, [])

  const logout = useCallback(() => {
    setSalio(true)
    terminarSesion()
  }, [terminarSesion])

  // Cierra la sesión sola cuando el JWT expira.
  useEffect(() => {
    if (!sesion) return
    const id = setInterval(() => {
      if (!auth.tokenVigente(sesion.token)) terminarSesion()
    }, 30000)
    return () => clearInterval(id)
  }, [sesion, terminarSesion])

  const valor = useMemo(
    () => ({ usuario: sesion?.usuario ?? null, token: sesion?.token ?? null, cargando, salio, login, logout }),
    [sesion, cargando, salio, login, logout],
  )

  return <AuthContext value={valor}>{children}</AuthContext>
}
