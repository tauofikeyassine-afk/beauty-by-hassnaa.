import { useTranslation } from 'react-i18next'
import { PageHead, Title } from '../components/ui'
import { ServiceMenu } from '../components/blocks'
import { HAIR_SERVICES } from '../data/services'

export default function Services() {
  const { t } = useTranslation()
  return (
    <>
      <PageHead kicker={t('menuKicker')} title={t('menuTitle')} text={t('pageServicesText')} />
      <section className="wrap pb-28"><ServiceMenu /></section>
      <section className="bg-blush py-24">
        <div className="wrap">
          <p className="kicker text-fuchsia">{t('hair')}</p>
          <Title text={t('hairTitle')} className="mt-5 mb-12 text-5xl text-wine md:text-7xl" />
          <ServiceMenu services={HAIR_SERVICES} />
        </div>
      </section>
    </>
  )
}
