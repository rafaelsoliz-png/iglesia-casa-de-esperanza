import { AUTH_API } from '../config'
import { aUsuario, type UsuarioApi } from './authService'
import { http } from './http'

/** GET de usuarios del sistema (solo se usa en la pantalla del administrador). */
export async function listarUsuarios() {
  const data = await http<{ users: UsuarioApi[] }>(
    `${AUTH_API}/users?limit=20&select=username,firstName,lastName,email,role`,
  )
  return data.users.map(aUsuario)
}
