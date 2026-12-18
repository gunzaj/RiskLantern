import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Brand, ButtonLink, HelpLink } from '../components/ui'
import { Icon } from '../components/Icon'
import { LanguagePicker } from '../components/LanguagePicker'
import { ScamSpotter } from '../components/ScamSpotter'
import { ThemeToggle } from '../components/ThemeToggle'
import { useT, type UiKey } from '../i18n'
import { localizeLearnTopic } from '../i18n/content'
import { buildPlan } from '../lib/engine'
import { load } from '../lib/storage'
import { usePageTitle } from '../lib/usePageTitle'
import {
  CATEGORY_ICON,
  LEARN_TOPICS,
  readMinutes,
  relatedTopics,
  topicById,
  topicIdsInPlan,
  type LearnCategory,
} from '../lib/learn'
import type { LearnTopic as Topic } from '../lib/learn'
import '../styles/learn.css'

const CAT_KEY: Record<LearnCategory, UiKey> = {
  accounts: 'learn.cat.accounts',
  devices: 'learn.cat.devices',
  money: 'learn.cat.money',
  crypto: 'learn.cat.crypto',
  opsec: 'learn.cat.opsec',
}

function LearnHeader() {
  const { t } = useT()
  return (
    <header className="learn-header mx-auto flex max-w-2xl items-center justify-between gap-2 px-5 py-4 sm:gap-3 sm:px-6">
      <Brand />
      <nav className="flex items-center gap-2 sm:gap-5">
        <Link to="/learn" className="link">
          {t('learn.nav')}
        </Link>
        <HelpLink />
        <LanguagePicker />
        <ThemeToggle />
      </nav>
    </header>
  )
}

function TopicBody({ topic, inPlan }: { topic: Topic; inPlan: boolean }) {
  const { t, locale } = useT()
  const topics = useMemo(() => LEARN_TOPICS.map((x) => localizeLearnTopic(x, locale)), [locale])
  const related = relatedTopics(topic, topics)

  const planActions = useMemo(() => {
    const { answers } = load()
    if (Object.keys(answers).length === 0) return []
    const plan = buildPlan(answers, locale)
    const wanted = new Set(topic.actions ?? [])
    return plan.actions.filter((a) => wanted.has(a.id))
  }, [topic, locale])

  return (
    <main className="mx-auto max-w-2xl px-5 pb-20 sm:px-6">
      <p className="mt-2">
        <Link to="/learn" className="link -ml-1">
          <Icon name="arrowLeft" className="icon-sm" />
          {t('learn.back')}
        </Link>
      </p>

      <div className="mt-3">
        <div className="flex flex-wrap items-center gap-2 text-meta text-muted">
          <span className="learn-ico" aria-hidden="true">
            <Icon name={CATEGORY_ICON[topic.category]} className="icon-sm" />
          </span>
          <span>{t(`learn.type.${topic.type}` as UiKey)}</span>
          <span aria-hidden="true">·</span>
          <span>{t(CAT_KEY[topic.category])}</span>
          <span aria-hidden="true">·</span>
          <span>{t('learn.minRead', { n: readMinutes(topic) })}</span>
          {inPlan && <span className="chip chip-accent">{t('learn.inPlan')}</span>}
        </div>
        <h1 className="mt-2 text-h1 font-extrabold">{topic.name}</h1>
        <p className="mt-2 text-h3 text-muted">{topic.oneLine}</p>
        <p className="mt-4 text-body">{topic.lead}</p>
      </div>

      <section className="learn-section">
        <h2 className="text-h3 font-bold">{t('learn.simple')}</h2>
        <div className="mt-2 space-y-3">
          {topic.simple.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {topic.analogy && (
          <p className="learn-analogy mt-4">
            <span className="learn-analogy-label">{t('learn.analogy')}</span>
            {topic.analogy}
          </p>
        )}
      </section>

      <section className="learn-section">
        {topic.howTitle && <h2 className="text-h3 font-bold">{topic.howTitle}</h2>}
        <ol className="learn-steps mt-3">
          {topic.how.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </section>

      {((topic.helps?.length ?? 0) > 0 || (topic.doesnt?.length ?? 0) > 0) && (
        <section className="learn-section grid gap-5 sm:grid-cols-2">
          {topic.helps && topic.helps.length > 0 && (
            <div className="learn-promise">
              <h2 className="learn-minihead text-good">{t('learn.helps')}</h2>
              <ul className="mt-2 space-y-1.5 text-meta">
                {topic.helps.map((x, i) => (
                  <li key={i} className="flex gap-2">
                    <Icon name="check" className="icon-sm mt-0.5 text-good" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {topic.doesnt && topic.doesnt.length > 0 && (
            <div className="learn-promise">
              <h2 className="learn-minihead text-harm">{t('learn.doesnt')}</h2>
              <ul className="mt-2 space-y-1.5 text-meta">
                {topic.doesnt.map((x, i) => (
                  <li key={i} className="flex gap-2">
                    <Icon name="minus" className="icon-sm mt-0.5 text-harm" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {(topic.id === 'phishing' || topic.id === 'fake-support') && <ScamSpotter />}

      {topic.words.length > 0 && (
        <section className="learn-section">
          <h2 className="text-h3 font-bold">{t('learn.words')}</h2>
          <dl className="learn-defs mt-3">
            {topic.words.map((w) => (
              <div key={w.term} className="learn-def">
                <dt>{w.term}</dt>
                <dd>{w.def}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {topic.tools && topic.tools.length > 0 && (
        <section className="learn-section">
          <h2 className="text-h3 font-bold">{t('learn.tools')}</h2>
          <ul className="learn-tools mt-3">
            {topic.tools.map((tool) => (
              <li key={tool.url}>
                <a href={tool.url} target="_blank" rel="noopener noreferrer" className="learn-tool">
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{tool.name}</span>
                    {tool.note && <span className="mt-0.5 block text-meta text-muted">{tool.note}</span>}
                  </span>
                  <Icon name="external" className="icon-sm text-muted" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {planActions.length > 0 && (
        <section className="learn-section">
          <h2 className="text-h3 font-bold">{t('learn.inYourPlan')}</h2>
          <ul className="learn-list mt-3">
            {planActions.map((action) => (
              <li key={action.id}>
                <Link to={`/plan?task=${encodeURIComponent(action.id)}`} className="learn-row">
                  <span className="learn-ico" aria-hidden="true">
                    <Icon name="book" className="icon-sm" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="learn-row-name">{action.title}</span>
                    <span className="learn-row-meta">
                      {action.time} · {t('points.plus', { points: action.points })}
                    </span>
                  </span>
                  <Icon name="chevronRight" className="learn-row-chev text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="learn-section">
          <h2 className="text-h3 font-bold">{t('learn.related')}</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {related.map((other) => (
              <li key={other.id}>
                <Link to={`/learn/${other.id}`} className="learn-related">
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{other.name}</span>
                    <span className="mt-0.5 block text-meta text-muted">{other.oneLine}</span>
                  </span>
                  <Icon name="chevronRight" className="icon-sm text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}

/** One explainer topic at its own address (#/learn/passkeys). */
export default function LearnTopic() {
  const { id = '' } = useParams()
  const { t, locale } = useT()
  const topics = useMemo(() => LEARN_TOPICS.map((topic) => localizeLearnTopic(topic, locale)), [locale])
  const topic = topicById(id, topics)
  usePageTitle(topic ? topic.name : t('learn.notFoundTitle'))

  const inPlan = useMemo(() => {
    const { answers } = load()
    if (Object.keys(answers).length === 0) return false
    const actions = buildPlan(answers, locale).actions.map((a) => a.id)
    return topicIdsInPlan(actions).has(id)
  }, [id, locale])

  if (!topic) {
    return (
      <div className="min-h-screen">
        <LearnHeader />
        <main className="mx-auto max-w-2xl px-5 pb-20 sm:px-6">
          <h1 className="mt-6 text-h1 font-extrabold">{t('learn.notFoundTitle')}</h1>
          <p className="mt-2 text-muted">{t('learn.notFoundText')}</p>
          <div className="mt-6">
            <ButtonLink to="/learn">{t('learn.allExplainers')}</ButtonLink>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <LearnHeader />
      <TopicBody topic={topic} inPlan={inPlan} />
    </div>
  )
}
