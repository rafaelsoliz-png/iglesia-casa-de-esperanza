import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.svg'
import { IGLESIA } from '../config'
import { useAuth } from '../hooks/useAuth'
import { PATHS } from '../routes/paths'

export default function Header() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()
  const [abierto, setAbierto] = useState(false)
  const cerrar = () => setAbierto(false)

  function salir() {
    cerrar()
    logout()
    navigate(PATHS.login, { state: { salida: true } })
  }

  return (
    <header className="header">
      <Link to={PATHS.inicio} className="marca" onClick={cerrar}>
        <img src={logo} alt="Logo de la iglesia" width="36" height="36" />
        <span>{IGLESIA.nombre}</span>
      </Link>

      <button
        type="button"
        className="menu-boton"
        aria-expanded={abierto}
        aria-controls="menu"
        onClick={() => setAbierto(!abierto)}
      >
        <span aria-hidden="true">☰</span> Menú
      </button>

      <nav id="menu" className={abierto ? 'menu abierto' : 'menu'} aria-label="Principal">
        <NavLink to={PATHS.inicio} end onClick={cerrar}>
          Inicio
        </NavLink>
        {usuario?.rol === 'admin' && (
          <>
            <NavLink to={PATHS.adminMiembros} onClick={cerrar}>
              Gestionar miembros
            </NavLink>
            <NavLink to={PATHS.adminUsuarios} onClick={cerrar}>
              Usuarios
            </NavLink>
          </>
        )}
        {usuario?.rol === 'invitado' && (
          <NavLink to={PATHS.miembros} onClick={cerrar}>
            Ver miembros
          </NavLink>
        )}
        {usuario ? (
          <>
            <span className="sesion">
              {usuario.nombre} · <strong>{usuario.rol === 'admin' ? 'Administrador' : 'Invitado'}</strong>
            </span>
            <button type="button" className="btn btn-oro" onClick={salir}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link to={PATHS.login} className="btn btn-oro" onClick={cerrar}>
            Iniciar sesión
          </Link>
        )}
      </nav>
    </header>
  )
}
