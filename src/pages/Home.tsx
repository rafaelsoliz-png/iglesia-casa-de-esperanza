import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import alabanza from '../assets/alabanza.svg'
import iglesia from '../assets/iglesia.svg'
import jovenes from '../assets/jovenes.svg'
import ninos from '../assets/ninos.svg'
import Seo from '../components/Seo'
import { IGLESIA } from '../config'
import { PATHS } from '../routes/paths'

const VALORES = [
  { titulo: 'Misión', texto: 'Compartir el amor de Dios y acompañar a cada persona en su crecimiento espiritual.' },
  { titulo: 'Visión', texto: 'Ser una iglesia que transforma familias y sirve activamente a su comunidad.' },
  { titulo: 'Valores', texto: 'Fe, servicio, comunión, integridad y generosidad en todo lo que hacemos.' },
]

const MINISTERIOS_DESTACADOS = [
  { titulo: 'Alabanza', imagen: alabanza, alt: 'Notas musicales que representan el ministerio de alabanza', texto: 'Música y adoración en cada culto. Ensayos los viernes.' },
  { titulo: 'Jóvenes', imagen: jovenes, alt: 'Tres jóvenes reunidos en grupo', texto: 'Reuniones, campamentos y discipulado para jóvenes de 15 a 30 años.' },
  { titulo: 'Niños', imagen: ninos, alt: 'Biblia abierta con una cruz, para la escuela dominical', texto: 'Escuela dominical con historias bíblicas, juegos y enseñanza.' },
]

const HORARIOS = [
  { dia: 'Domingo', hora: '09:00 y 18:00', actividad: 'Culto general y escuela dominical' },
  { dia: 'Miércoles', hora: '19:30', actividad: 'Reunión de oración' },
  { dia: 'Viernes', hora: '19:00', actividad: 'Estudio bíblico y ensayo de alabanza' },
  { dia: 'Sábado', hora: '17:00', actividad: 'Reunión de jóvenes' },
]

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    // getElementById no falla con hashes inválidos como "#1" (querySelector lanzaría un error).
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
  }, [hash])

  return (
    <>
      <Seo
        titulo="Una familia de fe en La Paz"
        descripcion="Conoce la Iglesia Casa de Esperanza: nuestra misión, ministerios, horarios de culto y contacto en La Paz, Bolivia."
      />
      <section className="hero" aria-labelledby="titulo-principal">
        <div className="hero-texto">
          <h1 id="titulo-principal">{IGLESIA.nombre}</h1>
          <p>Un lugar para creer, crecer y servir. Te esperamos cada domingo con las puertas abiertas.</p>
          <div className="hero-botones">
            <Link to={`${PATHS.inicio}#horarios`} className="btn btn-oro">
              Ver horarios
            </Link>
            <Link to={`${PATHS.inicio}#nosotros`} className="btn btn-borde">
              Conócenos
            </Link>
          </div>
        </div>
        <img src={iglesia} alt="Ilustración del templo de la iglesia con una cruz y el sol" width="480" height="360" />
      </section>

      <section id="nosotros" className="seccion contenedor" aria-labelledby="t-nosotros">
        <h2 id="t-nosotros">Quiénes somos</h2>
        <p>Somos una comunidad cristiana que nació para acompañar a las familias de nuestra ciudad.</p>
        <div className="rejilla">
          {VALORES.map((v) => (
            <article key={v.titulo} className="tarjeta">
              <h3>{v.titulo}</h3>
              <p>{v.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="ministerios" className="seccion franja" aria-labelledby="t-ministerios">
        <div className="contenedor">
          <h2 id="t-ministerios">Ministerios</h2>
          <p>Cada persona tiene un lugar para servir según sus dones.</p>
          <div className="rejilla">
            {MINISTERIOS_DESTACADOS.map((m) => (
              <article key={m.titulo} className="tarjeta tarjeta-imagen">
                <img src={m.imagen} alt={m.alt} width="320" height="180" loading="lazy" />
                <h3>{m.titulo}</h3>
                <p>{m.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="horarios" className="seccion contenedor" aria-labelledby="t-horarios">
        <h2 id="t-horarios">Horarios de reunión</h2>
        <ul className="horarios">
          {HORARIOS.map((h) => (
            <li key={h.dia}>
              <strong>{h.dia}</strong>
              <time>{h.hora}</time>
              <span>{h.actividad}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="contacto" className="seccion franja" aria-labelledby="t-contacto">
        <div className="contenedor">
          <h2 id="t-contacto">Visítanos</h2>
          <address>
            <p>{IGLESIA.direccion}</p>
            <p>
              <a href={`mailto:${IGLESIA.email}`}>{IGLESIA.email}</a>
            </p>
            <p>
              <a href={`tel:${IGLESIA.telefono.replace(/\s/g, '')}`}>{IGLESIA.telefono}</a>
            </p>
          </address>
        </div>
      </section>
    </>
  )
}
