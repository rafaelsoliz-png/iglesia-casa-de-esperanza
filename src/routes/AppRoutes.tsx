import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import ErrorBoundary from '../components/ErrorBoundary'
import Layout from '../components/Layout'
import Spinner from '../components/Spinner'
import Home from '../pages/Home'
import Login from '../pages/Login'
import { PATHS } from './paths'
import ProtectedRoute from './ProtectedRoute'

// Carga diferida de los paneles privados. Inicio y Login van en el paquete principal
// para que se pinten sin esperar otra descarga (mejor LCP).
const AdminMiembros = lazy(() => import('../pages/AdminMiembros'))
const AdminUsuarios = lazy(() => import('../pages/AdminUsuarios'))
const Miembros = lazy(() => import('../pages/Miembros'))
const NotFound = lazy(() => import('../pages/NotFound'))

export default function AppRoutes() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path={PATHS.inicio} element={<Home />} />
            <Route path={PATHS.login} element={<Login />} />
            <Route element={<ProtectedRoute rol="admin" />}>
              <Route path={PATHS.adminMiembros} element={<AdminMiembros />} />
              <Route path={PATHS.adminUsuarios} element={<AdminUsuarios />} />
            </Route>
            <Route element={<ProtectedRoute rol="invitado" />}>
              <Route path={PATHS.miembros} element={<Miembros />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
