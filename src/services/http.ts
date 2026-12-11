export class HttpError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

/** Envoltura de fetch: agrega JSON, tiempo límite y convierte los fallos en mensajes legibles. */
export async function http<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers)
  if (options.body) headers.set('Content-Type', 'application/json; charset=utf-8')

  let res: Response
  try {
    res = await fetch(url, { ...options, headers, signal: AbortSignal.timeout(15000) })
  } catch {
    throw new HttpError('No se pudo conectar con el servidor. Revisa tu conexión.', 0)
  }

  const data: unknown = await res.json().catch(() => null)
  if (!res.ok) {
    const mensaje = (data as { message?: string } | null)?.message
    throw new HttpError(mensaje ?? `El servidor respondió con error ${res.status}.`, res.status)
  }
  return data as T
}

export const mensajeDeError = (e: unknown) => (e instanceof Error ? e.message : 'Ocurrió un error inesperado.')
