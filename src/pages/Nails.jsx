import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { BookButton, Parallax, Reveal, Title } from '../components/ui'
import { EditorialGallery, VideoStrip } from '../components/blocks'
import { NAILS, VIDEOS } from '../data/media'

const TECH = ['art', 'french', 'gel', 'perm', 'ext', 'mani']

export function Filters({ cats, value, onChange, id }) {
  const { t } = useTranslation()
  return (
    <div className="mb-12 flex flex-wrap gap-x-8 gap-y-2 border-b border-current/20">
      {cats.map((c) => (
        <button key={c} onClick={() => onChange(c)} aria-pressed={value === c} className="relative min-h-12 cursor-pointer font-serif text-2xl">
          {t(`cat_${c}`)}
          {value === c && <motion.span layoutId={id} className="absolute inset-x-0 -bottom-px h-0.5 bg-fuchsia" />}
        </button>
      ))}
    </div>
  )
}

export default function Nails() {
  const { t } = useTranslation()
  const [cat, setCat] = useState('all')
  return (
    <div className="bg-wine-deep text-ivory">
      <header className="wrap grid items-end gap-8 pt-28 pb-24 md:grid-cols-12 md:pt-36">
        <div className="relative z-10 md:col-span-7">
          <p className="kicker text-champagne">{t('nails')}</p>
          <Title as="h1" text={t('nailsTitle')} className="mt-6 text-[clamp(3.5rem,10vw,9rem)] italic" />
          <p className="mt-7 max-w-md text-lg opacity-80">{t('nailsText')}</p>
          <div className="mt-9"><BookButton service="nails" /></div>
        </div>
        <div className="md:col-span-5"><Parallax id="nails/french-glitter" alt={t('altFrenchGlitter')} className="arch aspect-[3/4]" eager /></div>
      </header>

      <section className="wrap pb-28">
        <ol className="grid gap-x-16 md:grid-cols-2">
          {TECH.map((k, i) => (
            <Reveal as="li" key={k} delay={(i % 2) * 0.1} className="group flex gap-6 border-t border-ivory/20 py-8">
              <span className="font-serif text-3xl text-champagne italic transition-transform duration-500 group-hover:-translate-y-1">✿</span>
              <div>
                <h2 className="font-serif text-3xl md:text-4xl">{t(`t_${k}`)}</h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed opacity-70">{t(`x_${k}`)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="wrap pb-28">
        <Title text={t('lookbook')} className="mb-8 text-5xl md:text-7xl" />
        <Filters id="nail-filter" cats={['all', 'french', 'art', 'care']} value={cat} onChange={setCat} />
        <EditorialGallery items={NAILS.filter((n) => cat === 'all' || n.cat === cat)} />
      </section>

      <section className="wrap pb-28">
        <Title text={t('videos')} className="mb-10 text-5xl md:text-7xl" />
        <VideoStrip videos={VIDEOS.filter((v) => v.cat === 'nails' || v.cat === 'care')} />
        <div className="mt-16 text-center"><BookButton /></div>
      </section>
    </div>
  )
}
