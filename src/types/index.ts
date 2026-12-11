export type Rol = 'admin' | 'invitado'

export interface Usuario {
  id: number
  username: string
  nombre: string
  email: string
  rol: Rol
}

export interface Sesion {
  token: string
  usuario: Usuario
}

export const MINISTERIOS = ['Alabanza', 'Jóvenes', 'Niños', 'Damas', 'Caballeros', 'Intercesión', 'Evangelismo'] as const
export type Ministerio = (typeof MINISTERIOS)[number]

export const ESTADOS = ['Activo', 'Nuevo', 'Inactivo'] as const
export type Estado = (typeof ESTADOS)[number]

export interface Miembro {
  id: number
  nombre: string
  email: string
  telefono: string
  ciudad: string
  ministerio: Ministerio
  fechaIngreso: string // AAAA-MM-DD
  estado: Estado
}

/** Datos del formulario: un miembro sin id (lo asigna el servicio). */
export type MiembroInput = Omit<Miembro, 'id'>

export type Errores<T> = Partial<Record<keyof T, string>>

export interface Aviso {
  tipo: 'exito' | 'error'
  texto: string
}
