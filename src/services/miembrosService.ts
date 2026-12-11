import { MIEMBROS_API } from '../config'
import { ESTADOS, MINISTERIOS, type Miembro, type MiembroInput } from '../types'
import { http } from './http'

/*
 * JSONPlaceholder responde a GET, POST, PUT y DELETE, pero NO guarda los cambios.
 * Por eso, después de cada respuesta correcta, el cambio se guarda en localStorage
 * y se vuelve a aplicar sobre la lista que trae el GET.
 */
const CAMBIOS_KEY = 'iglesia_cambios'

interface Cambios {
  creados: Miembro[]
  editados: Record<number, Miembro>
  eliminados: number[]
}

interface PersonaApi {
  id: number
  name: string
  email: string
}

const CIUDADES = ['La Paz', 'El Alto', 'Cochabamba', 'Santa Cruz', 'Oruro', 'Sucre', 'Tarija', 'Potosí']

/** Adapta una persona de la API (nombre y correo) a un miembro de la iglesia. */
function aMiembro(p: PersonaApi): Miembro {
  const mes = String((p.id % 12) + 1).padStart(2, '0')
  const dia = String(((p.id * 3) % 28) + 1).padStart(2, '0')
  return {
    id: p.id,
    nombre: p.name.replace(/^(Mr|Mrs|Ms|Dr)\.\s+/, '').replace(/\s+[IVX]+$/, ''),
    email: p.email.toLowerCase(),
    telefono: String(70000000 + p.id * 123457),
    ciudad: CIUDADES[p.id % CIUDADES.length],
    ministerio: MINISTERIOS[p.id % MINISTERIOS.length],
    fechaIngreso: `${2018 + (p.id % 8)}-${mes}-${dia}`,
    estado: ESTADOS[p.id % 4 === 0 ? 1 : p.id % 7 === 0 ? 2 : 0],
  }
}

function leerCambios(): Cambios {
  try {
    const guardado = localStorage.getItem(CAMBIOS_KEY)
    if (guardado) return JSON.parse(guardado) as Cambios
  } catch {
    localStorage.removeItem(CAMBIOS_KEY)
  }
  return { creados: [], editados: {}, eliminados: [] }
}

const guardarCambios = (c: Cambios) => localStorage.setItem(CAMBIOS_KEY, JSON.stringify(c))

const autorizacion = (token: string) => ({ Authorization: `Bearer ${token}` })

// Los registros creados desde la app no existen en el servidor: se usa el recurso 1 para la simulación.
const idRemoto = (id: number) => (leerCambios().creados.some((m) => m.id === id) ? 1 : id)

/** GET */
export async function listarMiembros(token: string): Promise<Miembro[]> {
  const personas = await http<PersonaApi[]>(`${MIEMBROS_API}/users`, { headers: autorizacion(token) })
  const { creados, editados, eliminados } = leerCambios()
  return [...[...creados].reverse(), ...personas.map(aMiembro)]
    .filter((m) => !eliminados.includes(m.id))
    .map((m) => editados[m.id] ?? m)
}

/** POST */
export async function crearMiembro(datos: MiembroInput, token: string): Promise<Miembro> {
  await http(`${MIEMBROS_API}/users`, { method: 'POST', headers: autorizacion(token), body: JSON.stringify(datos) })
  const cambios = leerCambios()
  // La API siempre devuelve el mismo id (11), así que se genera uno único.
  const nuevo: Miembro = { ...datos, id: Date.now() }
  cambios.creados.push(nuevo)
  guardarCambios(cambios)
  return nuevo
}

/** PUT: reemplaza el registro completo */
export async function actualizarMiembro(id: number, datos: MiembroInput, token: string): Promise<Miembro> {
  const miembro: Miembro = { ...datos, id }
  await http(`${MIEMBROS_API}/users/${idRemoto(id)}`, {
    method: 'PUT',
    headers: autorizacion(token),
    body: JSON.stringify(miembro),
  })
  const cambios = leerCambios()
  cambios.editados[id] = miembro
  guardarCambios(cambios)
  return miembro
}

/** DELETE */
export async function eliminarMiembro(id: number, token: string): Promise<void> {
  await http(`${MIEMBROS_API}/users/${idRemoto(id)}`, { method: 'DELETE', headers: autorizacion(token) })
  const cambios = leerCambios()
  cambios.eliminados.push(id)
  guardarCambios(cambios)
}

/** Descarta los cambios locales y vuelve a los datos originales de la API. */
export const restaurarDatos = () => localStorage.removeItem(CAMBIOS_KEY)
