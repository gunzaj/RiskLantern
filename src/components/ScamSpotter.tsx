import { useState } from 'react'
import { useT } from '../i18n'
import { Icon } from './Icon'

interface Scenario {
  id: string
  fromKey: 'scam.q1.from' | 'scam.q2.from' | 'scam.q3.from'
  msgKey: 'scam.q1.msg' | 'scam.q2.msg' | 'scam.q3.msg'
  whyKey: 'scam.q1.why' | 'scam.q2.why' | 'scam.q3.why'
  answer: 'scam' | 'safe'
}

const SCENARIOS: readonly Scenario[] = [
  { id: 'q1', fromKey: 'scam.q1.from', msgKey: 'scam.q1.msg', whyKey: 'scam.q1.why', answer: 'scam' },
  { id: 'q2', fromKey: 'scam.q2.from', msgKey: 'scam.q2.msg', whyKey: 'scam.q2.why', answer: 'scam' },
  { id: 'q3', fromKey: 'scam.q3.from', msgKey: 'scam.q3.msg', whyKey: 'scam.q3.why', answer: 'safe' },
]

/** Interactive 3-message practice drill embedded in phishing / fake-support explainers. */
export function ScamSpotter() {
  const { t } = useT()
  const [picks, setPicks] = useState<Record<string, 'scam' | 'safe'>>({})

  const answered = Object.keys(picks).length
  const right = SCENARIOS.filter((s) => picks[s.id] === s.answer).length

  return (
    <section className="learn-section" aria-labelledby="scam-spotter-title">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="scam-spotter-title" className="text-h3 font-bold">
          {t('scam.title')}
        </h2>
        {answered > 0 && (
          <span className="num text-meta font-semibold text-accent-text" aria-live="polite">
            {t('scam.score', { right, total: SCENARIOS.length })}
          </span>
        )}
      </div>
      <p className="mt-1.5 text-meta text-muted">{t('scam.lead')}</p>

      <ol className="mt-4 grid gap-3">
        {SCENARIOS.map((s) => {
          const pick = picks[s.id]
          const isCorrect = pick === s.answer
          return (
            <li key={s.id} className={`scam-card${pick ? (isCorrect ? ' is-right' : ' is-wrong') : ''}`}>
              <p className="scam-from">{t(s.fromKey)}</p>
              <blockquote className="scam-msg">“{t(s.msgKey)}”</blockquote>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-pressed={pick === 'scam'}
                  onClick={() => setPicks((cur) => ({ ...cur, [s.id]: 'scam' }))}
                  className={`scam-btn${pick === 'scam' ? ' is-picked' : ''}`}
                >
                  <Icon name="alert" className="icon-sm" />
                  {t('scam.scam')}
                </button>
                <button
                  type="button"
                  aria-pressed={pick === 'safe'}
                  onClick={() => setPicks((cur) => ({ ...cur, [s.id]: 'safe' }))}
                  className={`scam-btn${pick === 'safe' ? ' is-picked' : ''}`}
                >
                  <Icon name="shield" className="icon-sm" />
                  {t('scam.safe')}
                </button>
              </div>
              {pick && (
                <p className={`scam-feedback${isCorrect ? ' is-right' : ' is-wrong'}`} role="status">
                  <b>{isCorrect ? t('scam.correct') : t('scam.wrong')}</b> {t(s.whyKey)}
                </p>
              )}
            </li>
          )
        })}
      </ol>

      {answered === SCENARIOS.length && (
        <button type="button" onClick={() => setPicks({})} className="btn btn-secondary mt-4">
          <Icon name="undo" className="icon-sm" />
          {t('scam.reset')}
        </button>
      )}
    </section>
  )
}
