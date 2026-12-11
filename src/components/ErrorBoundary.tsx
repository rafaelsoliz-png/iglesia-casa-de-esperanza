import { Component, type ReactNode } from 'react'

interface State {
  hayError: boolean
}

/** Si un componente falla al mostrarse, enseña un mensaje en lugar de dejar la pantalla en blanco. */
export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hayError: false }

  static getDerivedStateFromError(): State {
    return { hayError: true }
  }

  render() {
    if (!this.state.hayError) return this.props.children
    return (
      <div className="contenedor no-encontrado" role="alert">
        <h1>Algo salió mal</h1>
        <p>Ocurrió un error inesperado al mostrar esta página.</p>
        <button type="button" className="btn" onClick={() => window.location.assign('/')}>
          Volver al inicio
        </button>
      </div>
    )
  }
}
