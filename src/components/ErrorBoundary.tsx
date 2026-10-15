import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Logo } from './ui'

interface Props {
  children: ReactNode
}

interface State {
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('RiskLantern crashed:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <Logo className="h-10 w-10" />
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Something went wrong</h1>
          <p className="mt-3 max-w-md leading-relaxed text-stone-500">
            An unexpected error occurred. Your answers stay in this browser, so reload to pick up
            where you left off.
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ error: null })
              window.location.reload()
            }}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Reload
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
