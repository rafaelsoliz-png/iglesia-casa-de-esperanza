import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Spinner from '../components/Spinner'
import { useAuth } from '../hooks/useAuth'
import type { Rol } from '../types'
import { panelDe, PATHS } from './paths'

/** Exige sesión iniciada y el rol indicado. */
export default function ProtectedRoute({ rol }: { rol: Rol }) {
  const { usuario, cargando, salio } = useAuth()
  const location = useLocation()

  if (cargando) return <Spinner texto="Verificando tu sesión..." />
  if (!usuario) return <Navigate to={PATHS.login} replace state={salio ? { salida: true } : { desde: location.pathname }} />
  if (usuario.rol !== rol) return <Navigate to={panelDe(usuario.rol)} replace state={{ denegado: true }} />
  return <Outlet />
}
