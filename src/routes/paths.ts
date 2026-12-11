import type { Rol } from '../types'

export const PATHS = {
  inicio: '/',
  login: '/login',
  adminMiembros: '/admin/miembros',
  adminUsuarios: '/admin/usuarios',
  miembros: '/miembros',
} as const

export const panelDe = (rol: Rol) => (rol === 'admin' ? PATHS.adminMiembros : PATHS.miembros)
