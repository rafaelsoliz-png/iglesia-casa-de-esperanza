import { useEffect, useRef, type ReactNode } from 'react'

interface Props {
  titulo: string
  onCerrar: () => void
  children: ReactNode
}

/** Ventana modal sobre <dialog>: atrapa el foco y se cierra con Escape. */
export default function Modal({ titulo, onCerrar, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialogo = ref.current
    if (dialogo && !dialogo.open) dialogo.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-titulo"
      onCancel={(e) => {
        e.preventDefault()
        onCerrar()
      }}
    >
      <h2 id="modal-titulo">{titulo}</h2>
      {children}
    </dialog>
  )
}
