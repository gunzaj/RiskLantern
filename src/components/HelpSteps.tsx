import { useT } from '../i18n'

/** First aid for someone who was just hacked or scammed. Shown on its own
 *  page (reachable from every header) and at the end of the plan. */
export function HelpSteps({ className = 'text-meta text-muted' }: { className?: string }) {
  const { t } = useT()
  return (
    <ol className={`list-decimal space-y-2 pl-5 ${className}`}>
      <li>{t('plan.help.1')}</li>
      <li>{t('plan.help.2')}</li>
      <li>{t('plan.help.3')}</li>
      <li>{t('plan.help.4')}</li>
    </ol>
  )
}
