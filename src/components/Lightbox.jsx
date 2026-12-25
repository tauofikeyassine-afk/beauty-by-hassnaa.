import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Keyboard, Navigation } from 'swiper/modules'
import { useTranslation } from 'react-i18next'
import 'swiper/css'
import { src } from '../data/media'
import { ChevronLeft, ChevronRight, X } from './icons'

export default function Lightbox({ items, index, onClose }) {
  const { t, i18n } = useTranslation()
  const box = useRef(null)
  const prev = useRef(null)
  const next = useRef(null)
  const rtl = i18n.dir() === 'rtl'
  useEffect(() => {
    const opener = document.activeElement
    const root = document.getElementById('root')
    root.inert = true
    document.documentElement.style.overflow = 'hidden'
    box.current.querySelector('button').focus()
    const esc = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', esc)
    return () => {
      root.inert = false
      document.documentElement.style.overflow = ''
      removeEventListener('keydown', esc)
      opener?.focus()
    }
  }, [onClose])
  const ctrl = 'absolute z-10 grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-ivory/30 bg-wine-deep/60 text-ivory'
  return createPortal(
    <motion.div ref={box} role="dialog" aria-modal="true" aria-label={t('gallery')} data-lenis-prevent className="fixed inset-0 z-[90] bg-wine-deep/97"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <button onClick={onClose} aria-label={t('close')} className={`${ctrl} end-4 top-4`}><X /></button>
      <Swiper className="h-full" dir={i18n.dir()} initialSlide={index} modules={[Keyboard, Navigation]} keyboard loop={items.length > 2} spaceBetween={24}
        onBeforeInit={(s) => { s.params.navigation.prevEl = prev.current; s.params.navigation.nextEl = next.current }} navigation>
        {items.map((it) => (
          <SwiperSlide key={it.id}>
            <figure className="flex h-full flex-col items-center justify-center gap-4 px-4 py-20 text-ivory">
              <img src={src(it.id)} alt={t(it.alt)} loading="lazy" className="min-h-0 max-w-full flex-1 object-contain" />
              <figcaption className="font-serif text-xl italic">{t(it.alt)}</figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
      <button ref={prev} aria-label={t('prev')} className={`${ctrl} start-4 bottom-4`}>{rtl ? <ChevronRight /> : <ChevronLeft />}</button>
      <button ref={next} aria-label={t('next')} className={`${ctrl} end-4 bottom-4`}>{rtl ? <ChevronLeft /> : <ChevronRight />}</button>
    </motion.div>,
    document.body,
  )
}
