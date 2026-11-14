import { ButtonLink, Logo } from '../components/ui'
import { LanguagePicker } from '../components/LanguagePicker'
import { useT } from '../i18n'
import { usePageTitle } from '../lib/usePageTitle'

export default function NotFound() {
  const { t } = useT()
  usePageTitle(t('notFound.title'))
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Logo className="h-10 w-10" />
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight">{t('notFound.title')}</h1>
      <p className="mt-3 max-w-md leading-relaxed text-muted">{t('notFound.text')}</p>
      <div className="mt-8">
        <ButtonLink to="/">{t('notFound.back')}</ButtonLink>
      </div>
      <LanguagePicker className="mt-4" />
    </div>
  )
}
