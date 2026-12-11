import { IGLESIA } from '../config'

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        {IGLESIA.nombre} · {IGLESIA.direccion}
      </p>
      <p>
        © {new Date().getFullYear()} {IGLESIA.nombre}. Todos los derechos reservados.
      </p>
    </footer>
  )
}
