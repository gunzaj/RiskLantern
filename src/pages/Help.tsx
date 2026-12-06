import { Link } from 'react-router-dom'
import { Brand } from '../components/ui'
import { Icon } from '../components/Icon'
import { HelpSteps } from '../components/HelpSteps'
import { LanguagePicker } from '../components/LanguagePicker'
import { useT } from '../i18n'
import { load } from '../lib/storage'
import { usePageTitle } from '../lib/usePageTitle'

/** First aid for the one urgent case. Its own address (#/help), so it works
 *  without a plan and can be bookmarked or sent to someone. */
export default function Help() {
  const { t } = useT()
  usePageTitle(t('help.title'))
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
