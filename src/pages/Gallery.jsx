import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHead, Title } from '../components/ui'
import { EditorialGallery, VideoStrip } from '../components/blocks'
import { HAIR, NAILS, SALON, VIDEOS } from '../data/media'
import { SITE } from '../data/site'
import { Instagram } from '../components/icons'
import { Filters } from './Nails'

const ALL = [...NAILS.slice(0, 2), ...HAIR, ...NAILS.slice(2, 6), ...SALON, ...NAILS.slice(6)]

export default function Gallery() {
  const { t } = useTranslation()
  const [cat, setCat] = useState('all')
  const group = { art: 'nails', french: 'nails' }
  const match = (x) => cat === 'all' || (group[x.cat] || x.cat) === cat
  return (
    <>
      <PageHead kicker={t('gallery')} title={t('galleryTitle')} text={t('galleryText')} />
      <section className="wrap pb-24">
        <Filters id="gal-filter" cats={['all', 'nails', 'hair', 'care']} value={cat} onChange={setCat} />
        <EditorialGallery items={ALL.filter(match)} />
      </section>
      <section className="bg-blush py-24">
        <div className="wrap">
          <Title text={t('videos')} className="mb-10 text-5xl text-wine md:text-7xl" />
          <VideoStrip videos={VIDEOS.filter(match)} />
          <div className="mt-14 text-center">
            <a href={SITE.instagram} target="_blank" rel="noreferrer" className="btn text-wine"><Instagram size={16} />{t('follow')}</a>
          </div>
        </div>
      </section>
    </>
  )
}
