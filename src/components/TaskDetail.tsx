import { badgeMeta } from '../lib/badges'
import { threatNames } from '../lib/prompt'
import { useT } from '../i18n'
import { linkify } from '../lib/linkify'
import { subtaskKey, subtaskProgress, isActionDone } from '../lib/progress'
import type { PlannedAction, ToolLink } from '../lib/types'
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
            className="font-semibold text-lantern-700 underline decoration-lantern-300 underline-offset-2 hover:decoration-lantern-700"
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

export function Check({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border-[1.5px] transition-colors ${
        checked ? 'border-sage-500 bg-sage-500' : 'border-control bg-surface'
      }`}
    >
      {checked && (
        <svg viewBox="0 0 14 14" className="h-3 w-3 overflow-visible">
          <path
            d="M2 7.4 5.6 11 12 3.4"
            fill="none"
            stroke="#fff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  )
}

function Section({
  title,
  right,
  index,
  children,
}: {
  title: string
  right?: string
  index: number
  children: React.ReactNode
}) {
  return (
    <section className="task-sec mt-7" style={{ '--s': index } as React.CSSProperties}>
      <h3 className="mb-2.5 flex items-baseline justify-between font-sans text-xs font-semibold uppercase tracking-[0.12em] text-muted">
        {title}
        {right && (
          <span
            className="font-data text-xs font-medium normal-case tracking-normal"
            aria-live="polite"
          >
            {right}
          </span>
        )}
      </h3>
      {children}
    </section>
  )
}

const CHIP = 'rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-stone-600'
const CARD =
  'task-tool grid gap-1.5 rounded-[14px] bg-surface px-4 py-3.5 ring-1 ring-inset ring-stone-200/70 transition-[transform,box-shadow] duration-200'

function ToolCard({ tool, index }: { tool: ToolLink; index: number }) {
  const { t } = useT()
  const body = (
    <>
      <span className="flex items-center gap-2">
        <b className="text-[15px] font-bold">{tool.name}</b>
        {tool.pick && (
          <span className="rounded-full bg-lantern-400 px-2 py-0.5 font-data text-[10px] font-semibold uppercase tracking-[0.06em] text-on-accent">
            {t('task.goodPick')}
          </span>
        )}
        <span aria-hidden="true" className="ml-auto font-bold text-lantern-700">↗</span>
      </span>
      {tool.note && <span className="text-sm leading-relaxed text-muted">{tool.note}</span>}
      {tool.tags && tool.tags.length > 0 && (
        <span className="flex flex-wrap gap-1.5">
          {tool.tags.map((tag, i) => (
            <i key={i} className={`${CHIP} not-italic`}>{tag}</i>
          ))}
        </span>
      )}
    </>
  )
  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${CARD} task-in`}
      style={{ '--i': index + 1 } as React.CSSProperties}
    >
      {body}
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
  const defendsAgainst = threatNames(action.threats, locale).join(' · ')
  const Heading = `h${headingLevel}` as 'h1' | 'h2'
  const hasTools = (action.tools?.length ?? 0) > 0
  const hasBuiltIn = (action.builtIn?.length ?? 0) > 0
  let s = 0

  return (
    <div>
      {blockers.length > 0 && !complete && (
        <p className="mb-4 rounded-[14px] bg-lantern-50/60 px-4 py-3.5 text-sm leading-relaxed text-stone-600 ring-1 ring-inset ring-lantern-200">
          {t('task.buildsOn')}{' '}
          <button
            onClick={() => onOpenOther(blockers[0].id)}
            className="font-semibold text-lantern-700 hover:underline"
          >
            {blockers[0].title} →
          </button>{' '}
          {t('task.buildsOnAfter')}
        </p>
      )}

      <Heading
        id={headingId}
        className="text-[26px] font-extrabold leading-[1.15] tracking-tight text-balance sm:text-3xl"
      >
        {action.title}
      </Heading>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 text-[13px] text-muted">
        <span>
          {t('card.meta', { time: action.time, points: action.points })}
          {badge && (
            <>
              {' · '}
              <span className="font-semibold text-lantern-700" title={badge.hint}>
                {badge.label}
              </span>
            </>
          )}
          {complete && (
            <>
              {' · '}
              <span className="font-semibold text-sage-600">{t('task.done')}</span>
            </>
          )}
          {' · '}
        </span>
        <span className="no-print">
          <PromptBox rec={action} compact />
        </span>
      </div>

      {action.need && (
        <p className="mt-3.5 text-sm leading-relaxed text-muted">
          <b className="font-semibold text-ink">{t('task.need')}</b> {action.need}
        </p>
      )}

      <Section title={t('task.why')} index={s++}>
        <p className="max-w-[60ch] text-[15px] leading-relaxed text-stone-600">{action.why}</p>
        {action.warning && (
          <p className="mt-3.5 rounded-xl bg-lantern-50 px-3.5 py-3 text-sm leading-relaxed text-lantern-700 ring-1 ring-inset ring-lantern-200">
            <b>{t('task.warning')}</b> {action.warning}
          </p>
        )}
      </Section>

      {action.learn && action.learn.length > 0 && (
        <Section title={t('task.new')} index={s++}>
          {action.learn.map((l, i) => (
            <details
              key={i}
              className="task-gloss mb-2 rounded-[14px] bg-surface ring-1 ring-inset ring-stone-200/70"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 text-[15px] font-semibold">
                {l.q}
                <span aria-hidden="true" className="task-arr text-muted transition-transform duration-300">↓</span>
              </summary>
              <p className="px-4 pb-3.5 text-sm leading-relaxed text-muted">{l.a}</p>
            </details>
          ))}
        </Section>
      )}

      {(hasTools || hasBuiltIn) && (
        <Section
          title={action.toolsTitle ?? (hasTools ? t('task.tools') : t('task.builtIn'))}
          index={s++}
        >
          <div className="grid gap-2.5">
            {action.tools?.map((t, i) => <ToolCard key={t.url} tool={t} index={i} />)}
            {action.builtIn?.map((b, i) => (
              <div
                key={b.name}
                className={`${CARD} task-in`}
                style={{ '--i': (action.tools?.length ?? 0) + i + 1 } as React.CSSProperties}
              >
                <span className="flex items-center gap-2">
                  <b className="text-[15px] font-bold">{b.name}</b>
                </span>
                {b.note && <span className="text-sm leading-relaxed text-muted">{b.note}</span>}
                {b.tags && b.tags.length > 0 && (
                  <span className="flex flex-wrap gap-1.5">
                    {b.tags.map((tag, i) => (
                      <i key={i} className={`${CHIP} not-italic`}>{tag}</i>
                    ))}
                  </span>
                )}
              </div>
            ))}
          </div>
          {action.lookFor && action.lookFor.length > 0 && (
            <div className="mt-3.5 rounded-[14px] bg-sage-50 px-4 py-3.5 ring-1 ring-inset ring-sage-100">
              <b className="mb-1.5 block text-[13px] text-sage-700">{t('task.lookFor')}</b>
              <ul className="list-disc space-y-1 pl-[18px] text-sm leading-relaxed text-stone-600">
                {action.lookFor.map((x, i) => <li key={i}>{x}</li>)}
              </ul>
            </div>
          )}
        </Section>
      )}

      <Section
        title={total > 0 ? t('task.stepByStep') : t('task.howTo')}
        right={
          total > 0
            ? t(complete ? 'task.progressDone' : 'task.progress', { done: completed, total })
            : undefined
        }
        index={s++}
      >
        {total > 0 ? (
          <div>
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
                  style={{ '--i': i } as React.CSSProperties}
                  className="task-in mb-2 flex min-h-11 w-full cursor-pointer items-start gap-3.5 rounded-[14px] bg-surface px-4 py-3.5 text-left ring-1 ring-inset ring-stone-200/70 transition-[background-color,transform] duration-200 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-500"
                >
                  <span className="pt-px"><Check checked={checked} /></span>
                  <span
                    className={`flex-1 text-[15px] leading-snug ${
                      checked ? 'text-muted line-through decoration-ink/20' : ''
                    }`}
                  >
                    <StepText text={sub} tools={action.tools} />
                  </span>
                </div>
              )
            })}
            <details className="task-gloss mt-3 rounded-[14px] bg-surface ring-1 ring-inset ring-stone-200/70">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 text-[15px] font-semibold">
                {t('task.shortVersion')}
                <span aria-hidden="true" className="task-arr text-muted transition-transform duration-300">↓</span>
              </summary>
              <ol className="list-decimal space-y-1.5 pb-3.5 pl-9 pr-4 text-sm leading-relaxed text-muted">
                {action.steps.map((step, i) => (
                  <li key={i}><StepText text={step} tools={action.tools} /></li>
                ))}
              </ol>
            </details>
          </div>
        ) : (
          <ol className="list-decimal space-y-2 pl-5 text-[15px] leading-relaxed">
            {action.steps.map((step, i) => (
              <li key={i}><StepText text={step} tools={action.tools} /></li>
            ))}
          </ol>
        )}
      </Section>

      <Section title={t('task.defends')} index={s++}>
        <p className="text-[15px] leading-relaxed text-stone-600">{defendsAgainst}</p>
      </Section>

      <section className="no-print task-sec mt-7" style={{ '--s': s++ } as React.CSSProperties}>
        <div className="min-w-0 [&_pre]:[overflow-wrap:anywhere]">
          <PromptBox rec={action} />
        </div>
      </section>
    </div>
  )
}
