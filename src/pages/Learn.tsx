import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Brand, ButtonLink, HelpLink } from '../components/ui'
import { Icon } from '../components/Icon'
import { LanguagePicker } from '../components/LanguagePicker'
import { ThemeToggle } from '../components/ThemeToggle'
import { useT, type UiKey } from '../i18n'
import { localizeLearnTopic } from '../i18n/content'
import { buildPlan } from '../lib/engine'
import { load } from '../lib/storage'
import { usePageTitle } from '../lib/usePageTitle'
import {
  CATEGORY_ICON,
  LEARN_CATEGORIES,
  LEARN_TOPICS,
  filterTopics,
  readMinutes,
  topicIdsInPlan,
  type LearnCategory,
} from '../lib/learn'
import '../styles/learn.css'

const CAT_KEY: Record<LearnCategory | 'all', UiKey> = {
  all: 'learn.cat.all',
  accounts: 'learn.cat.accounts',
  devices: 'learn.cat.devices',
  money: 'learn.cat.money',
  crypto: 'learn.cat.crypto',
  opsec: 'learn.cat.opsec',
}

/** The browsable library of plain-words explainers. Its own address (#/learn),
 *  usable with or without a plan. */
export default function Learn() {
  const { t, tp, locale } = useT()
  usePageTitle(t('learn.nav'))
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<LearnCategory | 'all'>('all')

  const topics = useMemo(() => LEARN_TOPICS.map((topic) => localizeLearnTopic(topic, locale)), [locale])
  const planActionIds = useMemo(() => {
    const { answers } = load()
    if (Object.keys(answers).length === 0) return [] as string[]
    return buildPlan(answers, locale).actions.map((a) => a.id)
  }, [locale])
  const inPlan = useMemo(() => topicIdsInPlan(planActionIds), [planActionIds])
  const planCount = topics.filter((topic) => inPlan.has(topic.id)).length

  const trimmed = query.trim()
  const filtered = filterTopics(topics, query, category)
  const settled = trimmed.length > 0 || category !== 'all'
  const groups = LEARN_CATEGORIES.map((cat) => ({
    cat,
    items: filtered.filter((topic) => topic.category === cat),
  })).filter((group) => group.items.length > 0)

  const count = settled
    ? t('learn.countOf', { shown: filtered.length, total: topics.length })
    : tp('learn.count', filtered.length)
  const matching = trimmed ? ` ${t('learn.matching', { query: trimmed })}` : ''

  function clear() {
    setQuery('')
    setCategory('all')
  }

  return (
    <div className="min-h-screen">
      <header className="learn-header mx-auto flex max-w-2xl items-center justify-between gap-2 px-5 py-4 sm:gap-3 sm:px-6">
        <Brand />
        <nav className="flex items-center gap-2 sm:gap-5">
          <Link to={planActionIds.length > 0 ? '/plan' : '/assessment'} className="link">
            {planActionIds.length > 0 ? t('plan.pageTitle') : t('landing.start')}
          </Link>
          <HelpLink />
          <LanguagePicker />
          <ThemeToggle />
        </nav>
      </header>

      <main className="mx-auto max-w-2xl px-5 pb-20 sm:px-6">
        <div className="mt-4">
          <p className="learn-eyebrow">{t('learn.eyebrow')}</p>
          <h1 className="mt-1 text-h1 font-extrabold">{t('learn.title')}</h1>
          <p className="mt-3 max-w-[62ch] text-muted">{t('learn.lead')}</p>
          {planCount > 0 && (
            <p className="mt-2 max-w-[62ch] text-meta text-muted">{t('learn.inPlanLead', { n: planCount })}</p>
          )}
        </div>

        <div className="learn-search mt-6">
          <Icon name="search" className="icon-sm text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('learn.searchPlaceholder')}
            aria-label={t('learn.searchLabel')}
            className="learn-search-input"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label={t('learn.clearSearch')} className="learn-xbtn">
              <Icon name="x" className="icon-sm" />
            </button>
          )}
        </div>

        <div className="learn-chips mt-3" role="group" aria-label={t('learn.filterLabel')}>
          {(['all', ...LEARN_CATEGORIES] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={category === id}
              onClick={() => setCategory(id)}
              className={`learn-chip${category === id ? ' is-on' : ''}`}
            >
              {t(CAT_KEY[id])}
            </button>
          ))}
        </div>

        <p className="learn-count" aria-live="polite">
          {count}
          {matching}
        </p>

        {groups.length > 0 ? (
          <div id="learn-library">
            {groups.map((group) => (
              <section key={group.cat} aria-labelledby={`learn-cat-${group.cat}`} className="mt-6">
                <h2 id={`learn-cat-${group.cat}`} className="learn-group-head">
                  {t(CAT_KEY[group.cat])}
                </h2>
                <ul className="learn-list mt-2">
                  {group.items.map((topic) => (
                    <li key={topic.id}>
                      <Link to={`/learn/${topic.id}`} className="learn-row">
                        <span className="learn-ico" aria-hidden="true">
                          <Icon name={CATEGORY_ICON[topic.category]} className="icon-sm" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="learn-row-name">
                            {topic.name}
                            {inPlan.has(topic.id) && <span className="chip chip-accent">{t('learn.inPlan')}</span>}
                          </span>
                          <span className="learn-row-sub">{topic.oneLine}</span>
                          <span className="learn-row-meta">
                            {t(`learn.type.${topic.type}` as UiKey)} · {t(CAT_KEY[topic.category])} ·{' '}
                            {t('learn.minRead', { n: readMinutes(topic) })}
                          </span>
                        </span>
                        <Icon name="chevronRight" className="learn-row-chev text-muted" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-card border border-line bg-surface px-5 py-6 text-center">
            <h2 className="text-h3 font-bold">{t('learn.emptyTitle', { query: trimmed })}</h2>
            <p className="mt-1.5 text-meta text-muted">{t('learn.emptyText')}</p>
            <button type="button" onClick={clear} className="btn btn-secondary mt-4">
              {t('learn.clearFilters')}
            </button>
          </div>
        )}

        {planActionIds.length === 0 && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-card border border-line bg-surface p-5">
            <p className="min-w-[14rem] flex-1 text-meta text-muted">{t('learn.noPlan')}</p>
            <ButtonLink to="/assessment" variant="secondary">
              {t('learn.takeCheck')}
            </ButtonLink>
          </div>
        )}
      </main>
    </div>
  )
}
