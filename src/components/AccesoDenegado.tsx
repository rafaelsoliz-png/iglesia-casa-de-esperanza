import { useLocation } from 'react-router-dom'
import Alerta from './Alerta'

/** Aviso cuando alguien intenta entrar a una ruta que su rol no permite. */
export default function AccesoDenegado() {
  const { state } = useLocation()
  if (!(state as { denegado?: boolean } | null)?.denegado) return null
  return <Alerta tipo="error" texto="No tienes permiso para entrar a esa sección con tu rol." />
}
