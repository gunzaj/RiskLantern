import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Logo } from './ui'
import { t } from '../i18n'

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
          <h1 className="mt-6 text-h1 font-extrabold">{t('error.title')}</h1>
          <p className="mt-3 max-w-md text-muted">
            {t('error.text')}
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ error: null })
              window.location.reload()
            }}
            className="btn btn-primary mt-8"
          >
            {t('error.reload')}
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
