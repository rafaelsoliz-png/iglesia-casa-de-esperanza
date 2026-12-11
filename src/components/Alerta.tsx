import type { Aviso } from '../types'

export default function Alerta({ tipo, texto, onCerrar }: Aviso & { onCerrar?: () => void }) {
  return (
    <div className={`alerta alerta-${tipo}`} role={tipo === 'error' ? 'alert' : 'status'}>
      <span>{texto}</span>
      {onCerrar && (
        <button type="button" className="alerta-cerrar" onClick={onCerrar} aria-label="Cerrar mensaje">
          ×
        </button>
      )}
    </div>
  )
}
