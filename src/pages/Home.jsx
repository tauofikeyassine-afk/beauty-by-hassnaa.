import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Swiper, SwiperSlide } from 'swiper/react'
import { FreeMode } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/free-mode'
import { BookButton, Img, Parallax, Reveal, Sprig, Title } from '../components/ui'
import { MapBlock, Price, ServiceMenu, VideoStrip } from '../components/blocks'
import { NAILS, VIDEOS } from '../data/media'
import { PROMO_PRICE, SERVICES } from '../data/services'
import { SITE } from '../data/site'
import { ArrowUpRight, Instagram } from '../components/icons'

function Hero() {
  const { t } = useTranslation()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  return (
    <section ref={ref} className="relative min-h-svh overflow-hidden bg-wine-deep text-ivory lg:grid lg:grid-cols-[1.05fr_.95fr]">
      <motion.div style={{ y }} className="absolute inset-0 lg:relative lg:order-2">
        <video src={import.meta.env.BASE_URL + "media/videos/french-mani-pedi.mp4"} poster={import.meta.env.BASE_URL + "media/videos/french-mani-pedi-poster.webp"} autoPlay muted loop playsInline aria-hidden="true"
          ref={(v) => v && matchMedia('(prefers-reduced-motion: reduce)').matches && v.pause()} className="h-full w-full object-cover lg:absolute lg:inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-wine-deep via-wine-deep/55 to-wine-deep/10 lg:bg-none" />
      </motion.div>
      <div className="relative flex min-h-svh flex-col justify-end px-5 pt-28 pb-24 md:px-14 lg:justify-center lg:pb-16">
        <Sprig className="absolute end-4 top-24 hidden h-80 text-champagne/50 lg:block" />
        <Reveal><p className="kicker text-champagne">{t('heroKicker')}</p></Reveal>
        <h1 className="display mt-6 text-[clamp(3.6rem,9.5vw,8.5rem)]">
          {['heroA', 'heroB', 'heroC'].map((k, i) => (
            <span key={k} className="block overflow-hidden pb-[.06em]">
              <motion.span className={`block ${i === 2 ? 'text-blush italic' : ''}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.15 + i * 0.14, ease: [0.2, 0.7, 0.2, 1] }}>{t(k)}</motion.span>
            </span>
          ))}
        </h1>
        <Reveal delay={0.5}><p className="mt-6 max-w-md leading-relaxed opacity-85">{t('heroText')}</p></Reveal>
        <Reveal delay={0.65} className="mt-9 flex flex-wrap gap-4">
          <BookButton />
          <Link to="/services" className="btn">{t('services')}</Link>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  const { t, i18n } = useTranslation()
  return (
    <>
      <Hero />
      <div className="marquee-box overflow-hidden border-b border-wine/10 bg-blush py-4 text-wine" aria-hidden="true">
        <div className="marquee font-serif text-2xl italic">
          {[...SERVICES, ...SERVICES].map((s, i) => <span key={i} className="px-6 whitespace-nowrap">{t(`s_${s.id}`)} <span className="ps-10 text-fuchsia">✿</span></span>)}
        </div>
      </div>

      <section className="wrap grid gap-12 py-24 md:grid-cols-12 md:py-40">
        <div className="md:col-span-5">
          <Parallax id="nails/french-classic" alt={t('altFrench')} className="arch aspect-[3/4]" />
        </div>
        <div className="md:col-span-6 md:col-start-7 md:self-center">
          <p className="kicker text-fuchsia">{t('introKicker')}</p>
          <Title text={t('introTitle')} className="mt-6 text-5xl text-wine md:text-7xl" />
          <Reveal delay={0.2}><p className="mt-8 max-w-md text-lg leading-relaxed opacity-75">{t('introText')}</p></Reveal>
          <Reveal delay={0.3} className="mt-12 flex items-end gap-6">
            <div className="zoom aspect-square w-40"><Img id="nails/fuchsia-gold-salon" alt={t('altFuchsia')} sizes="160px" /></div>
            <Link to="/gallery" className="flex items-center gap-2 border-b border-fuchsia pb-1 text-sm">{t('gallery')}<ArrowUpRight size={15} className="rtl:-scale-x-100" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="overflow-hidden bg-wine py-24 text-ivory md:py-32">
        <div className="wrap flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker text-champagne">{t('nails')}</p>
            <Title text={t('nailsTitle')} className="mt-5 text-5xl md:text-7xl" />
            <p className="mt-5 max-w-md opacity-75">{t('nailsText')}</p>
          </div>
          <Link to="/nails" className="btn">{t('discover')}</Link>
        </div>
        <div className="wrap mt-14 cursor-grab">
          <Swiper key={i18n.dir()} dir={i18n.dir()} modules={[FreeMode]} freeMode slidesPerView={1.35} spaceBetween={16} breakpoints={{ 640: { slidesPerView: 2.4 }, 1024: { slidesPerView: 3.4, spaceBetween: 32 } }} className="!overflow-visible">
            {NAILS.slice(0, 7).map((n, i) => (
              <SwiperSlide key={n.id}>
                <Link to="/nails" className={`zoom block aspect-[3/4] ${i % 2 ? 'arch mt-12' : ''}`}><Img id={n.id} alt={t(n.alt)} sizes="(max-width:640px) 75vw, 30vw" /></Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="wrap grid gap-10 py-24 md:grid-cols-12 md:py-40">
        <div className="md:col-span-5 md:self-center">
          <p className="kicker text-fuchsia">{t('hair')}</p>
          <Title text={t('hairTitle')} className="mt-5 text-5xl text-wine md:text-7xl" />
          <p className="mt-6 max-w-md opacity-75">{t('hairText')}</p>
          <Link to="/hair" className="btn mt-9 text-wine">{t('discover')}</Link>
        </div>
        <div className="relative md:col-span-6 md:col-start-7">
          <Parallax id="hair/balayage-waves" alt={t('altWaves')} className="aspect-[3/4]" />
          <div className="absolute -start-6 -bottom-10 w-36 border-8 border-ivory md:-start-24 md:w-52">
            <Img id="hair/ba2-after" alt={t('after')} className="aspect-[3/4]" sizes="210px" />
          </div>
        </div>
      </section>

      <section className="wrap pb-28">
        <p className="kicker text-fuchsia">{t('menuKicker')}</p>
        <Title text={t('menuTitle')} className="mt-5 mb-12 text-5xl text-wine md:text-7xl" />
        <ServiceMenu />
      </section>

      <section className="relative overflow-hidden bg-fuchsia text-white">
        <div className="wrap grid items-center gap-10 py-24 md:grid-cols-[1fr_auto]">
          <div>
            <p className="kicker">{t('promoKicker')}</p>
            <Title text={t('promoTitle')} className="mt-5 max-w-xl text-5xl md:text-7xl" />
            <Link to="/promotions" className="btn mt-9">{t('seeOffer')}</Link>
          </div>
          <Reveal><Price value={PROMO_PRICE} className="block text-[clamp(8rem,22vw,18rem)] leading-none italic" /></Reveal>
        </div>
      </section>

      <section className="wrap py-24 md:py-36">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker text-fuchsia">{t('igKicker')}</p>
            <Title text={t('igTitle')} className="mt-5 text-5xl text-wine md:text-7xl" />
          </div>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="btn text-wine"><Instagram size={16} />{t('follow')}</a>
        </div>
        <VideoStrip videos={[VIDEOS[0], VIDEOS[2], VIDEOS[3]]} />
      </section>
      <MapBlock />
    </>
  )
}
