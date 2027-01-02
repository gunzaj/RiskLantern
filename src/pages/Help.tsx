import { Link, useSearchParams } from 'react-router-dom'
import { Brand } from '../components/ui'
import { Icon } from '../components/Icon'
import { HelpSteps } from '../components/HelpSteps'
import { Fold } from '../components/ui'
import { getAllUrgentActions } from '../lib/engine'
import { LanguagePicker } from '../components/LanguagePicker'
import { useT } from '../i18n'
import { load } from '../lib/storage'
import { usePageTitle } from '../lib/usePageTitle'

/** First aid for the one urgent case. Its own address (#/help), so it works
 *  without a plan and can be bookmarked or sent to someone. */
export default function Help() {
  const { t, locale } = useT()
  usePageTitle(t('help.title'))
  // Every incident guide, whether or not the plan lists it as urgent.
  const guides = getAllUrgentActions(locale)
  // A link can open one guide directly (the story ends on the stolen-phone one).
  const wanted = useSearchParams()[0].get('guide')
  const hasPlan = Object.keys(load().answers).length > 0
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <Brand />
        <LanguagePicker />
      </header>
      <main className="mx-auto max-w-2xl px-5 pb-20 sm:px-6">
        <h1 className="mt-6 text-h1 font-extrabold">{t('help.title')}</h1>
        <p className="mt-2 text-muted">{t('help.lead')}</p>
        <div className="mt-6 rounded-card border border-line bg-surface p-5">
          <HelpSteps className="font-medium marker:font-bold marker:text-harm" />
        </div>
        <section aria-labelledby="guides-heading" className="mt-8" data-incident-guides="true">
          <h2 id="guides-heading" className="text-h2 font-extrabold">
            {t('help.guides.title')}
          </h2>
          <p className="mt-1 text-meta text-muted">{t('help.guides.lead')}</p>
          <div className="mt-3">
            {guides.map((g) => (
              <Fold key={g.id} open={g.id === wanted} summary={<span className="font-display font-bold">{g.title}</span>}>
                <div data-guide={g.id} className="space-y-3 text-meta">
                  <p className="text-muted">{g.why}</p>
                  {g.warning && (
                    <p className="rounded-control bg-accent-bg p-3">
                      <b className="text-accent-text">{t('task.warning')}</b> {g.warning}
                    </p>
                  )}
                  <ol className="list-decimal space-y-1.5 pl-5">
                    {(g.subtasks ?? g.steps).map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </Fold>
            ))}
          </div>
        </section>
        <p className="mt-6">
          <Link to={hasPlan ? '/plan' : '/'} className="link">
            <Icon name="arrowLeft" className="icon-sm" />
            {hasPlan ? t('answers.backToPlan') : t('plan.backHome')}
          </Link>
        </p>
      </main>
    </div>
  )
}
