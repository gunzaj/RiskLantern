import { useId, useMemo, useRef } from 'react'
import { ButtonLink } from './ui'
import { Icon } from './Icon'
import { useT } from '../i18n'
import { localizeLearnTopic } from '../i18n/content'
import { LEARN_TOPICS, topicById } from '../lib/learn'
import { useDialog } from '../lib/useDialog'
import '../styles/learn.css'

/** A short explainer that opens over the task sheet or page, with a link to
 *  the full topic when the reader wants more. Mount it only while open. */
export function LearnQuick({ topicId, onClose }: { topicId: string; onClose: () => void }) {
  const { t, locale } = useT()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const topics = useMemo(() => LEARN_TOPICS.map((topic) => localizeLearnTopic(topic, locale)), [locale])
  const topic = topicById(topicId, topics)

  useDialog(panelRef, true, onClose, { initialFocus: closeRef })
  if (!topic) return null

  return (
    <>
      <div className="learn-quick-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="learn-quick"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="learn-eyebrow">{t('learn.quick.title')}</p>
            <h2 id={titleId} className="mt-1 text-h2 font-extrabold">
              {topic.name}
            </h2>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label={t('sheet.close')} className="icon-btn -mr-2 -mt-1">
            <Icon name="x" />
          </button>
        </div>

        <p className="mt-3 text-meta font-semibold text-accent-text">{topic.oneLine}</p>
        <p className="mt-3 text-muted">{topic.lead}</p>
        <p className="mt-3">{topic.simple[0]}</p>
        {topic.analogy && (
          <p className="learn-analogy mt-4">
            <span className="learn-analogy-label">{t('learn.analogy')}</span>
            {topic.analogy}
          </p>
        )}
        {topic.howTitle && <h3 className="mt-5 text-body font-bold">{topic.howTitle}</h3>}
        <ol className="learn-steps mt-2">
          {topic.how.slice(0, 3).map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
        <div className="mt-6">
          <ButtonLink to={`/learn/${topic.id}`} variant="secondary">
            {t('learn.quick.more')}
            <Icon name="chevronRight" className="icon-sm" />
          </ButtonLink>
        </div>
      </div>
    </>
  )
}
