import { useMemo, useState } from 'react'
import { badgeMeta } from '../lib/badges'
import { threatNames } from '../lib/prompt'
import { useT } from '../i18n'
import { localizeLearnTopic } from '../i18n/content'
import { linkify } from '../lib/linkify'
import { subtaskKey, subtaskProgress, isActionDone } from '../lib/progress'
import { LEARN_TOPICS, topicsForAction } from '../lib/learn'
import type { PlannedAction, ToolLink } from '../lib/types'
import { Icon } from './Icon'
import { LearnQuick } from './LearnQuick'
import { PromptBox } from './PromptBox'
import '../styles/sheet.css'

export interface TaskDetailProps {
  action: PlannedAction
  done: Record<string, boolean>
  /** Unfinished tasks this one builds on (first one is named). */
  blockers: PlannedAction[]
  onSetSubtask: (index: number, value: boolean) => void
  onOpenOther: (id: string) => void
  /** id for the title element so a dialog can point aria-labelledby at it. */
  headingId?: string
  /** Page uses h1, sheet uses h2. */
  headingLevel?: 1 | 2
}

export function StepText({ text, tools }: { text: string; tools?: ToolLink[] }) {
  return (
    <>
      {linkify(text, tools).map((seg, i) =>
        seg.url ? (
          <a
            key={i}
            href={seg.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            className="text-link"
          >
            {seg.text}
          </a>
        ) : (
          <span key={i}>{seg.text}</span>
        ),
      )}
    </>
  )
}

/** A square check box. The tick is always in the markup and draws itself in
 *  when the box becomes checked. */
export function Check({ checked }: { checked: boolean }) {
  return (
    <span aria-hidden="true" className={`check-box${checked ? ' is-checked' : ''}`}>
      <svg viewBox="0 0 14 14">
        <path d="M2.5 7.4 5.6 10.5 11.5 3.9" pathLength="1" />
      </svg>
    </span>
  )
}

function Section({ title, right, children }: { title: string; right?: string; children: React.ReactNode }) {
  return (
    <section className="mt-7">
      <h3 className="mb-2.5 flex items-baseline justify-between gap-3 text-body font-bold">
        {title}
        {right && (
          <span className="num font-sans text-meta font-medium text-muted" aria-live="polite">
            {right}
          </span>
        )}
      </h3>
      {children}
    </section>
  )
}

const CARD = 'grid gap-1.5 rounded-card border border-line bg-surface px-4 py-3.5'

function Tags({ tags }: { tags?: string[] }) {
  if (!tags || tags.length === 0) return null
  return (
    <span className="flex flex-wrap gap-1.5">
      {tags.map((tag, i) => (
        <span key={i} className="chip">
          {tag}
        </span>
      ))}
    </span>
  )
}

function ToolCard({ tool }: { tool: ToolLink }) {
  const { t } = useT()
  return (
    <a href={tool.url} target="_blank" rel="noopener noreferrer" className={`${CARD} tool-card`}>
      <span className="flex items-center gap-2">
        <b className="text-body font-semibold">{tool.name}</b>
        {tool.pick && <span className="chip chip-accent">{t('task.goodPick')}</span>}
        <Icon name="external" className="icon-sm ml-auto text-muted" />
      </span>
      {tool.note && <span className="text-meta text-muted">{tool.note}</span>}
      <Tags tags={tool.tags} />
    </a>
  )
}

export function TaskDetail({
  action,
  done,
  blockers,
  onSetSubtask,
  onOpenOther,
  headingId,
  headingLevel = 2,
}: TaskDetailProps) {
  const { t, locale } = useT()
  const complete = isActionDone(action, done)
  const { completed, total } = subtaskProgress(action, done)
  const badge = action.badges[0] ? badgeMeta(action.badges[0], locale) : null
  const defends = threatNames(action.threats, locale)
  const Heading = `h${headingLevel}` as 'h1' | 'h2'
  const hasTools = (action.tools?.length ?? 0) > 0
  const hasBuiltIn = (action.builtIn?.length ?? 0) > 0
  const [quick, setQuick] = useState<string | null>(null)
  const topics = useMemo(() => {
    const all = LEARN_TOPICS.map((topic) => localizeLearnTopic(topic, locale))
    return topicsForAction(action.id, all)
  }, [action.id, locale])
  const hasLearn = (action.learn?.length ?? 0) > 0

  return (
    <div>
      {blockers.length > 0 && !complete && (
        <p className="mb-4 rounded-card border border-accent-line bg-accent-bg px-4 py-3 text-meta">
          {t('task.buildsOn')}{' '}
          <button type="button" onClick={() => onOpenOther(blockers[0].id)} className="text-link">
            {blockers[0].title}
          </button>
          . {t('task.buildsOnAfter')}
        </p>
      )}

      <Heading id={headingId} className="text-h2 font-extrabold">
        {action.title}
      </Heading>
      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-meta text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Icon name="clock" className="icon-sm" />
          {action.time}
        </span>
        <span className="num font-semibold text-accent-text">{t('points.plus', { points: action.points })}</span>
        {complete && <span className="chip chip-good">{t('task.done')}</span>}
      </p>

      {/* The tag's meaning is written out here; nothing hides behind a hover. */}
      {badge && (
        <p className="mt-3 rounded-control bg-accent-bg px-3 py-2 text-meta">
          <b className="font-semibold text-accent-text">{badge.label}:</b> {badge.hint}
        </p>
      )}

      {action.need && (
        <p className="mt-3.5 text-meta text-muted">
          <b className="font-semibold text-ink">{t('task.need')}</b> {action.need}
        </p>
      )}

      <Section title={t('task.why')}>
        <p className="max-w-[60ch]">{action.why}</p>
        {action.warning && (
          <p className="mt-3.5 rounded-card border border-accent-line bg-accent-bg px-3.5 py-3 text-meta">
            <b className="text-accent-text">{t('task.warning')}</b> {action.warning}
          </p>
        )}
      </Section>

      {(hasLearn || topics.length > 0) && (
        <Section title={t('task.new')}>
          {action.learn && action.learn.length > 0 && (
            <div>
              {action.learn.map((l, i) => (
                <details key={i} className="fold">
                  <summary>
                    <span className="min-w-0 flex-1">{l.q}</span>
                    <Icon name="chevronRight" className="fold-chevron" />
                  </summary>
                  <p className="pb-3.5 text-meta text-muted">{l.a}</p>
                </details>
              ))}
            </div>
          )}
          {topics.length > 0 && (
            <div className={`rounded-card border border-line bg-surface px-4 py-3${hasLearn ? ' mt-3.5' : ''}`}>
              <p className="learn-eyebrow">{t('learn.quick.title')}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {topics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setQuick(topic.id)}
                    aria-label={t('task.explainTopic', { topic: topic.name })}
                    className="learn-chip"
                  >
                    <Icon name="info" className="icon-sm" />
                    {topic.name}
                  </button>
                ))}
              </div>
            </div>
          )}
          {quick && <LearnQuick topicId={quick} onClose={() => setQuick(null)} />}
        </Section>
      )}

      {(hasTools || hasBuiltIn) && (
        <Section title={action.toolsTitle ?? (hasTools ? t('task.tools') : t('task.builtIn'))}>
          <div className="grid gap-2.5">
            {action.tools?.map((tool) => <ToolCard key={tool.url} tool={tool} />)}
            {action.builtIn?.map((b) => (
              <div key={b.name} className={CARD}>
                <b className="text-body font-semibold">{b.name}</b>
                {b.note && <span className="text-meta text-muted">{b.note}</span>}
                <Tags tags={b.tags} />
              </div>
            ))}
          </div>
          {action.lookFor && action.lookFor.length > 0 && (
            <div className="mt-3.5 rounded-card bg-good-bg px-4 py-3.5">
              <b className="mb-1.5 block text-meta text-good">{t('task.lookFor')}</b>
              <ul className="list-disc space-y-1 pl-5 text-meta">
                {action.lookFor.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>
          )}
        </Section>
      )}

      <Section
        title={total > 0 ? t('task.stepByStep') : t('task.howTo')}
        right={
          total > 0 ? t(complete ? 'task.progressDone' : 'task.progress', { done: completed, total }) : undefined
        }
      >
        {total > 0 ? (
          <div>
            <div className="steps">
              {action.subtasks!.map((sub, i) => {
                const checked = !!done[subtaskKey(action.id, i)]
                const toggle = () => onSetSubtask(i, !checked)
                return (
                  <div
                    key={i}
                    role="checkbox"
                    aria-checked={checked}
                    tabIndex={0}
                    onClick={toggle}
                    onKeyDown={(e) => {
                      if (e.target !== e.currentTarget) return
                      if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault()
                        toggle()
                      }
                    }}
                    className="step"
                  >
                    <Check checked={checked} />
                    <span className={checked ? 'text-muted line-through' : undefined}>
                      <StepText text={sub} tools={action.tools} />
                    </span>
                  </div>
                )
              })}
            </div>
            <details className="fold mt-3">
              <summary>
                <span className="min-w-0 flex-1">{t('task.shortVersion')}</span>
                <Icon name="chevronRight" className="fold-chevron" />
              </summary>
              <ol className="list-decimal space-y-1.5 pb-3.5 pl-5 text-meta text-muted">
                {action.steps.map((step, i) => (
                  <li key={i}>
                    <StepText text={step} tools={action.tools} />
                  </li>
                ))}
              </ol>
            </details>
          </div>
        ) : (
          <ol className="list-decimal space-y-2 pl-5">
            {action.steps.map((step, i) => (
              <li key={i}>
                <StepText text={step} tools={action.tools} />
              </li>
            ))}
          </ol>
        )}
      </Section>

      <Section title={t('task.defends')}>
        <ul className="flex flex-wrap gap-1.5">
          {defends.map((name) => (
            <li key={name} className="chip">
              {name}
            </li>
          ))}
        </ul>
      </Section>

      <section className="no-print mt-7">
        <PromptBox rec={action} />
      </section>
    </div>
  )
}
