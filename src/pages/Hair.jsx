import { useTranslation } from 'react-i18next'
import { BookButton, Img, Parallax, Reveal, Sprig, Title } from '../components/ui'
import { BeforeAfter, VideoStrip } from '../components/blocks'
import { BEFORE_AFTER, VIDEOS } from '../data/media'
import { HAIR_SERVICES } from '../data/services'

export default function Hair() {
  const { t } = useTranslation()
  return (
    <>
      <header className="relative grid min-h-svh bg-blush md:grid-cols-2">
        <Parallax id="hair/balayage-waves" alt={t('altWaves')} className="min-h-[68svh] md:min-h-svh" eager strength={5} />
        <div className="relative flex flex-col justify-center px-6 py-20 md:px-16">
          <Sprig className="absolute end-6 bottom-6 h-64 text-fuchsia/30" />
          <p className="kicker text-fuchsia">{t('hair')}</p>
          <Title as="h1" text={t('hairTitle')} className="mt-6 text-[clamp(3.4rem,7.5vw,7.5rem)] text-wine" />
          <p className="mt-7 max-w-md text-lg opacity-75">{t('hairText')}</p>
          <div className="mt-9"><BookButton service="styling" /></div>
        </div>
      </header>

      <div className="wrap py-24 md:py-36">
        {HAIR_SERVICES.map((s, i) => (
          <article key={s.id} className="mb-20 grid items-center gap-8 last:mb-0 md:grid-cols-12">
            <Reveal className={`md:col-span-5 ${i % 2 ? 'md:order-2 md:col-start-8' : ''}`}>
              <div className={`zoom aspect-[4/5] ${i % 2 ? '' : 'arch'}`}><Img id={s.img} alt={t(`s_${s.id}`)} /></div>
            </Reveal>
            <Reveal delay={0.15} className={`md:col-span-5 ${i % 2 ? 'md:col-start-2' : 'md:col-start-7'}`}>
              <h2 className="display text-5xl text-wine md:text-7xl">{t(`s_${s.id}`)}</h2>
              <p className="mt-5 max-w-sm text-lg opacity-75">{t(`d_${s.id}`)}</p>
              <p className="mt-4 text-sm text-fuchsia">{t('onRequest')}</p>
              <div className="mt-7"><BookButton service={s.id} solid={false} className="text-wine" /></div>
            </Reveal>
          </article>
        ))}
      </div>

      <section className="bg-wine py-24 text-ivory">
        <div className="wrap">
          <p className="kicker text-champagne">{t('baKicker')}</p>
          <Title text={t('baTitle')} className="mt-5 text-5xl md:text-7xl" />
          <p className="mt-4 mb-12 opacity-70">{t('baHint')}</p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {BEFORE_AFTER.map((b, i) => (
              <Reveal key={b.after} delay={i * 0.12} className={i === 1 ? 'lg:mt-16' : ''}><BeforeAfter {...b} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <Title text={t('videos')} className="mb-10 text-5xl text-wine md:text-7xl" />
        <VideoStrip videos={VIDEOS.filter((v) => v.cat === 'hair')} />
        <div className="mt-16 text-center"><BookButton service="care" /></div>
      </section>
    </>
  )
}
