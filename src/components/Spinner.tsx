export default function Spinner({ texto = 'Cargando...' }: { texto?: string }) {
  return (
    <p className="spinner" role="status">
      {texto}
    </p>
  )
}
