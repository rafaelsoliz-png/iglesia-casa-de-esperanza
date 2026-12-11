import { AUTH_API } from '../config'
import type { Sesion, Usuario } from '../types'
import { http, HttpError } from './http'

const TOKEN_KEY = 'iglesia_token'

export interface UsuarioApi {
  id: number
  username: string
  firstName: string
  lastName: string
  email: string
  role: string
}

// En la API existen "admin", "moderator" y "user": solo "admin" administra; el resto es invitado.
export const aUsuario = (u: UsuarioApi): Usuario => ({
  id: u.id,
  username: u.username,
  nombre: `${u.firstName} ${u.lastName}`,
  email: u.email,
  rol: u.role === 'admin' ? 'admin' : 'invitado',
})

/** Comprueba la fecha de expiración (exp) del payload del JWT. */
export function tokenVigente(token: string): boolean {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const { exp } = JSON.parse(atob(base64)) as { exp?: number }
    return typeof exp === 'number' && exp * 1000 > Date.now()
  } catch {
    return false
  }
}

export const cerrarSesion = () => localStorage.removeItem(TOKEN_KEY)

export function tokenGuardado(): string | null {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token && !tokenVigente(token)) {
    cerrarSesion()
    return null
  }
  return token
}

/** GET /auth/me: el servidor valida el JWT y devuelve el usuario con su rol real. */
export const obtenerPerfil = (token: string) =>
  http<UsuarioApi>(`${AUTH_API}/auth/me`, { headers: { Authorization: `Bearer ${token}` } }).then(aUsuario)

/** POST /auth/login: devuelve el JWT, que se guarda para mantener la sesión. */
export async function iniciarSesion(username: string, password: string): Promise<Sesion> {
  let token: string
  try {
    const data = await http<{ accessToken: string }>(`${AUTH_API}/auth/login`, {
      method: 'POST',
      body: JSON.stringify({ username, password, expiresInMins: 60 }),
    })
    token = data.accessToken
  } catch (e) {
    if (e instanceof HttpError && e.status === 400) {
      throw new HttpError('Usuario o contraseña incorrectos.', 400)
    }
    throw e
  }
  const usuario = await obtenerPerfil(token)
  localStorage.setItem(TOKEN_KEY, token)
  return { token, usuario }
}
