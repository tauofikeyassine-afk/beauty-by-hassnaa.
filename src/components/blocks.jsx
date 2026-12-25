import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { BookButton, Img, Reveal, Title } from './ui'
import Lightbox from './Lightbox'
import { DIRECTIONS, MAP_EMBED, SITE, waLink } from '../data/site'
import { SERVICES } from '../data/services'
import { src } from '../data/media'
import { Instagram, MapPin, MessageCircle, MoveHorizontal, Pause, Play } from './icons'

export const Price = ({ value, className = '' }) => {
  const { t } = useTranslation()
  if (value == null) return <span className={`text-sm opacity-70 ${className}`}>{t('onRequest')}</span>
  return <bdi dir="ltr" className={`font-serif whitespace-nowrap ${className}`}>{value} <small className="text-[.55em] tracking-widest">MAD</small></bdi>
}

export function Visual({ service, className = '' }) {
  const { t } = useTranslation()
  if (service.img) return <Img id={service.img} alt={t(`s_${service.id}`)} className={className} />
  return (
    <div className={`grain grid h-full w-full place-items-center bg-blush p-6 text-center text-wine ${className}`}>
      <div>
        <p className="font-serif text-4xl italic">{t(`s_${service.id}`)}</p>
        <p className="kicker mt-6 justify-center">{t('photoSoon')}</p>
      </div>
    </div>
  )
}

export function ServiceMenu({ services = SERVICES }) {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const s = services[active]
  return (
    <div className="lg:grid lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
      <ul className="border-t border-current/20">
        {services.map((x, i) => (
          <Reveal as="li" key={x.id} delay={i * 0.05} y={20} className="border-b border-current/20">
            <button onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)} aria-expanded={i === active}
              className="group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-start">
              <span className={`font-serif text-2xl leading-tight transition-all duration-500 md:text-4xl ${i === active ? 'ps-4 text-fuchsia italic' : 'group-hover:ps-2'}`}>{t(`s_${x.id}`)}</span>
              <Price value={x.price} className={x.price != null ? 'text-3xl' : 'shrink-0'} />
            </button>
            {/* mobile: detail opens in place */}
            <AnimatePresence initial={false}>
              {i === active && (
                <motion.div className="overflow-hidden lg:hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                  <div className="pb-8">
                    <div className="zoom aspect-[4/5] max-h-[28rem] w-full"><Visual service={x} /></div>
                    <p className="my-5 leading-relaxed opacity-75">{t(`d_${x.id}`)}</p>
                    <BookButton service={x.id} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        ))}
      </ul>
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <div className="arch zoom relative aspect-[4/5] max-h-[62vh] w-full overflow-hidden">
            <AnimatePresence>
              <motion.div key={s.id} className="absolute inset-0" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} exit={{ opacity: 0.99 }} transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}>
                <Visual service={s} />
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="my-5 min-h-12 max-w-sm leading-relaxed opacity-75">{t(`d_${s.id}`)}</p>
          <BookButton service={s.id} />
        </div>
      </div>
    </div>
  )
}

export function VideoCard({ video, className = '' }) {
  const { t } = useTranslation()
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const el = ref.current
    // Stop videos that scroll out of view
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && el.pause(), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const toggle = () => {
    const el = ref.current
    if (!el.paused) return el.pause()
    document.querySelectorAll('video[data-card]').forEach((v) => v.pause())
    el.play().catch(() => {})
  }
  return (
    <figure className={className}>
      <button onClick={toggle} aria-label={`${playing ? t('pause') : t('play')} — ${t(video.title)}`} className="group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden bg-wine">
        <video ref={ref} data-card src={video.src} poster={video.poster} preload="none" muted loop playsInline
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="h-full w-full object-cover" />
        <span className={`absolute end-4 bottom-4 grid h-12 w-12 place-items-center rounded-full bg-ivory text-wine transition ${playing ? 'opacity-60' : 'group-hover:scale-110'}`}>
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </span>
      </button>
      <figcaption className="mt-3 font-serif text-xl italic">{t(video.title)}</figcaption>
    </figure>
  )
}

const SPANS = [
  'col-span-2 md:col-span-7 aspect-[4/5]',
  'col-span-1 md:col-span-5 aspect-[3/4] md:mt-40',
  'col-span-1 md:col-span-4 aspect-[3/4] mt-10 md:mt-0',
  'col-span-2 md:col-span-8 aspect-[5/4] md:mt-24',
  'col-span-1 md:col-span-5 aspect-[3/4]',
  'col-span-1 md:col-span-4 aspect-[3/4] mt-10 md:mt-32',
  'col-span-2 md:col-span-3 aspect-[3/4]',
]

export function EditorialGallery({ items }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  return (
    <>
      <motion.div layout className="grid grid-cols-2 items-start gap-3 md:grid-cols-12 md:gap-8">
        <AnimatePresence mode="popLayout">
          {items.map((it, i) => (
            <motion.button layout key={it.id} onClick={() => setOpen(i)} aria-label={`${t('enlarge')} — ${t(it.alt)}`}
              className={`zoom cursor-zoom-in ${SPANS[i % SPANS.length]}`}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <Img id={it.id} alt={t(it.alt)} sizes="(max-width: 768px) 100vw, 55vw" />
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      {open !== null && <Lightbox items={items} index={open} onClose={close} />}
    </>
  )
}

export function BeforeAfter({ before, after }) {
  const { t } = useTranslation()
  const [pos, setPos] = useState(50)
  return (
    <div dir="ltr" className="relative aspect-[9/14] w-full overflow-hidden select-none focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-champagne">
      <img src={src(after)} alt={t('after')} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <img src={src(before)} alt={t('before')} loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <span className="absolute top-4 left-4 bg-wine-deep/80 px-3 py-1 text-xs text-ivory">{t('before')}</span>
      <span className="absolute top-4 right-4 bg-fuchsia px-3 py-1 text-xs text-white">{t('after')}</span>
      <span className="pointer-events-none absolute inset-y-0 w-px bg-ivory" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory text-wine"><MoveHorizontal size={18} /></span>
      </span>
      <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(+e.target.value)} aria-label={t('baHint')}
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
    </div>
  )
}

export function MapBlock() {
  const { t } = useTranslation()
  return (
    <section className="grid bg-blush lg:grid-cols-[.8fr_1.2fr]">
      <div className="px-6 py-20 md:px-16 lg:py-32">
        <p className="kicker text-fuchsia">{t('visitKicker')}</p>
        <Title text={t('visitTitle')} className="mt-5 text-6xl text-wine md:text-7xl" />
        <p dir="ltr" className="mt-6 text-sm opacity-70 rtl:text-right">34°15′34.1″N · 6°35′13.7″W</p>
        <div className="mt-10 flex flex-col items-start gap-4">
          <a className="btn btn-solid" href={DIRECTIONS} target="_blank" rel="noreferrer"><MapPin size={16} />{t('directions')}</a>
          <a className="btn text-wine" href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={16} />{t('whatsapp')}</a>
          <a className="btn text-wine" href={SITE.instagram} target="_blank" rel="noreferrer"><Instagram size={16} />{t('instagram')}</a>
        </div>
      </div>
      <iframe title={t('mapTitle')} src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[26rem] w-full border-0 lg:h-full lg:min-h-[36rem]" />
    </section>
  )
}

export function VideoStrip({ videos }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8">
      {videos.map((v, i) => (
        <Reveal key={v.src} delay={(i % 3) * 0.1} className={i % 3 === 1 ? 'md:mt-20' : ''}><VideoCard video={v} /></Reveal>
      ))}
    </div>
  )
}
