import type { Question } from '../lib/types'
import { Check } from './Check'
import { Icon } from './Icon'
import { useT } from '../i18n'
import { onRovingKeys, rovingStart } from '../lib/useRoving'

/** One question with its answers, for pages that show several at once (the
 *  answers page, the check-up). One tab stop per question; arrows move inside. */
export function AnswerQuestion({
  q,
  values,
  missing = false,
  isNew = false,
  onToggle,
}: {
  q: Question
  /** The picks that count: saved values this question still offers. */
  values: string[]
  missing?: boolean
  isNew?: boolean
  onToggle: (value: string) => void
}) {
  const { t } = useT()
  const tabStop = rovingStart(q.options.map((o) => values.includes(o.value)))
  return (
    <div id={`q-${q.id}`} className={`ans-q${missing ? ' missing' : ''}${isNew ? ' new' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-sans text-body font-semibold tracking-normal">{q.title}</h3>
        {isNew && <span className="chip chip-accent">{t('answers.new')}</span>}
      </div>
      <p className={`mt-0.5 text-meta ${missing ? 'font-semibold text-accent-text' : 'text-muted'}`}>
        {missing
          ? t('answers.pick')
          : q.type === 'multi'
            ? t('assessment.hintMulti')
            : q.required
              ? t('assessment.hintRequired')
              : t('assessment.hintSingle')}
      </p>
      <div
        className="mt-3 grid gap-2 sm:grid-cols-2"
        role={q.type === 'multi' ? 'group' : 'radiogroup'}
        aria-label={q.title}
        onKeyDown={onRovingKeys}
      >
        {q.options.map((opt, oi) => {
          const on = values.includes(opt.value)
          return (
            <button
              key={opt.value}
              type="button"
              role={q.type === 'multi' ? 'checkbox' : 'radio'}
              aria-checked={on}
              data-roving
              tabIndex={oi === tabStop ? 0 : -1}
              onClick={() => onToggle(opt.value)}
              className={`ans-opt${on ? ' is-on' : ''}`}
            >
              {opt.icon && <Icon name={opt.icon} className="ans-icon" />}
              <span className="min-w-0 flex-1">
                <span className="block text-meta font-medium">{opt.label}</span>
                {opt.hint && <span className="block text-caption text-muted">{opt.hint}</span>}
              </span>
              {q.type === 'multi' ? <Check checked={on} /> : <span aria-hidden="true" className={`radio-dot${on ? ' is-checked' : ''}`} />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
