import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react'

interface Base {
  id: string
  etiqueta: string
  error?: string
}

function Envoltura({ id, etiqueta, error, children }: Base & { children: ReactNode }) {
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      {children}
      {error && (
        <span id={`${id}-error`} className="campo-error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

const accesibilidad = (id: string, error?: string) => ({
  'aria-invalid': Boolean(error),
  'aria-describedby': error ? `${id}-error` : undefined,
})

/** Input con label y mensaje de error accesibles. */
export function CampoTexto({ id, etiqueta, error, ...props }: Base & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Envoltura id={id} etiqueta={etiqueta} error={error}>
      <input id={id} name={id} {...accesibilidad(id, error)} {...props} />
    </Envoltura>
  )
}

export function CampoSelect({
  id,
  etiqueta,
  error,
  opciones,
  ...props
}: Base & SelectHTMLAttributes<HTMLSelectElement> & { opciones: readonly string[] }) {
  return (
    <Envoltura id={id} etiqueta={etiqueta} error={error}>
      <select id={id} name={id} {...accesibilidad(id, error)} {...props}>
        {opciones.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </Envoltura>
  )
}
