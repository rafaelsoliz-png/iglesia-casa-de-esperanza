import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { IGLESIA } from '../config'

function fijarMeta(atributo: 'name' | 'property', clave: string, contenido: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${atributo}="${clave}"]`)
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute(atributo, clave)
    document.head.appendChild(meta)
  }
  meta.content = contenido
}

/** Título, meta description y Open Graph propios de cada página. */
export default function Seo({ titulo, descripcion }: { titulo: string; descripcion: string }) {
  const { pathname } = useLocation()

  useEffect(() => {
    const completo = `${titulo} | ${IGLESIA.nombre}`
    document.title = completo
    fijarMeta('name', 'description', descripcion)
    fijarMeta('property', 'og:title', completo)
    fijarMeta('property', 'og:description', descripcion)
    fijarMeta('property', 'og:url', window.location.origin + pathname)
    fijarMeta('property', 'og:image', `${window.location.origin}/og-image.png`)
  }, [titulo, descripcion, pathname])

  return null
}
