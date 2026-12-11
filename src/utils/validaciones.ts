import { ESTADOS, MINISTERIOS, type Errores, type MiembroInput } from '../types'

const SOLO_LETRAS = /^[\p{L}][\p{L}\s.'-]*$/u
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const TELEFONO = /^(\+591\s?)?[67]\d{7}$/
const USUARIO = /^[a-zA-Z0-9._-]+$/

export interface LoginInput {
  username: string
  password: string
}

export function validarLogin({ username, password }: LoginInput): Errores<LoginInput> {
  const e: Errores<LoginInput> = {}
  if (!username.trim()) e.username = 'El usuario es obligatorio.'
  else if (username.trim().length < 3) e.username = 'El usuario debe tener al menos 3 caracteres.'
  else if (!USUARIO.test(username.trim())) e.username = 'Solo letras, números, punto, guion y guion bajo.'
  if (!password) e.password = 'La contraseña es obligatoria.'
  else if (password.length < 6) e.password = 'La contraseña debe tener al menos 6 caracteres.'
  return e
}

export const hoy = () => new Date().toLocaleDateString('en-CA') // AAAA-MM-DD en hora local

export function validarMiembro(m: MiembroInput): Errores<MiembroInput> {
  const e: Errores<MiembroInput> = {}
  const nombre = m.nombre.trim()
  if (!nombre) e.nombre = 'El nombre es obligatorio.'
  else if (nombre.length < 3) e.nombre = 'El nombre debe tener al menos 3 caracteres.'
  else if (!SOLO_LETRAS.test(nombre)) e.nombre = 'El nombre solo puede contener letras y espacios.'

  if (!m.email.trim()) e.email = 'El correo es obligatorio.'
  else if (!EMAIL.test(m.email.trim())) e.email = 'Escribe un correo válido, ej: ana@correo.com.'

  if (!m.telefono.trim()) e.telefono = 'El celular es obligatorio.'
  else if (!TELEFONO.test(m.telefono.trim())) e.telefono = 'Celular de 8 dígitos que empiece con 6 o 7, ej: 71234567.'

  if (!m.ciudad.trim()) e.ciudad = 'La ciudad es obligatoria.'
  else if (m.ciudad.trim().length < 3) e.ciudad = 'La ciudad debe tener al menos 3 caracteres.'

  if (!MINISTERIOS.includes(m.ministerio)) e.ministerio = 'Selecciona un ministerio.'
  if (!ESTADOS.includes(m.estado)) e.estado = 'Selecciona un estado.'

  if (!m.fechaIngreso) e.fechaIngreso = 'La fecha de ingreso es obligatoria.'
  else if (m.fechaIngreso > hoy()) e.fechaIngreso = 'La fecha no puede ser futura.'
  else if (m.fechaIngreso < '1950-01-01') e.fechaIngreso = 'La fecha debe ser posterior a 1950.'
  return e
}
