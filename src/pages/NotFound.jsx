import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { PageHead } from '../components/ui'

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <PageHead kicker="404" title={t('notFound')} className="min-h-svh">
      <Link to="/" className="btn btn-solid mt-10">{t('home')}</Link>
    </PageHead>
  )
}
