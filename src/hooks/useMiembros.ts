import { useCallback, useEffect, useState } from 'react'
import { mensajeDeError } from '../services/http'
import { listarMiembros } from '../services/miembrosService'
import type { Miembro } from '../types'
import { useAuth } from './useAuth'

export function useMiembros() {
  const { token } = useAuth()
  const [miembros, setMiembros] = useState<Miembro[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)

  useEffect(() => {
    if (!token) return
    let vigente = true
    listarMiembros(token)
      .then((lista) => {
        if (!vigente) return
        setMiembros(lista)
        setError('')
      })
      .catch((e: unknown) => {
        if (vigente) setError(mensajeDeError(e))
      })
      .finally(() => {
        if (vigente) setCargando(false)
      })
    return () => {
      vigente = false
    }
  }, [token, version])

  const recargar = useCallback(() => {
    setCargando(true)
    setVersion((v) => v + 1)
  }, [])

  return { miembros, setMiembros, cargando, error, recargar }
}
