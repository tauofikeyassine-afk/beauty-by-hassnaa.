import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const PETAL = 'M20 2C34 8 40 24 30 38 26 44 22 40 20 36 18 40 14 44 10 38 0 24 6 8 20 2Z'
const seen = () => { try { return sessionStorage.getItem('bbh-intro') } catch { return null } }

function Bloom({ size, petals = 8, delay, className, color }) {
  return (
    <motion.svg viewBox="-50 -50 100 100" width={size} height={size} className={`absolute ${className}`}
      initial={{ rotate: -50, scale: 0.2, opacity: 0 }} animate={{ rotate: 12, scale: 1, opacity: 1 }} transition={{ duration: 2.6, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {[0, 1].map((ring) => Array.from({ length: petals }, (_, i) => (
        <g key={`${ring}${i}`} transform={`rotate(${(360 / petals) * i + ring * 22}) scale(${ring ? 0.6 : 1})`}>
          <path d={PETAL} transform="translate(-20 -48)" fill={color} fillOpacity={ring ? 0.85 : 0.5} stroke="#d9bd8c" strokeWidth=".5" />
        </g>
      )))}
      <circle r="6" fill="#d9bd8c" />
    </motion.svg>
  )
}

export default function Intro() {
  const reduce = useReducedMotion()
  const { t } = useTranslation()
  const [open, setOpen] = useState(() => !seen() && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (!open) return
    document.documentElement.style.overflow = 'hidden'
    const id = setTimeout(() => setOpen(false), 3600)
    return () => {
      clearTimeout(id)
      document.documentElement.style.overflow = ''
    }
  }, [open])
  useEffect(() => { if (!open) try { sessionStorage.setItem('bbh-intro', '1') } catch {} }, [open])
  if (reduce) return null
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-ivory" dir="ltr"
          exit={{ clipPath: 'circle(0% at 50% 50%)' }} initial={{ clipPath: 'circle(150% at 50% 50%)' }} transition={{ duration: 1, ease: [0.7, 0, 0.2, 1] }}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,#f6dbe4_0%,transparent_60%)]" />
          {Array.from({ length: 16 }, (_, i) => (
            <motion.svg key={i} viewBox="0 0 40 44" className="absolute top-0" width={14 + (i % 4) * 8} style={{ left: `${(i * 37) % 100}%` }}
              initial={{ y: -60, rotate: i * 40, opacity: 0 }} animate={{ y: '105vh', x: (i % 2 ? 1 : -1) * 90, rotate: i * 40 + 260, opacity: [0, 0.8, 0.6] }}
              transition={{ duration: 3 + (i % 5) * 0.4, delay: (i % 7) * 0.15, ease: 'linear' }}>
              <path d={PETAL} fill={['#c2096f', '#e98bb4', '#8d1650', '#f0b6cd'][i % 4]} />
            </motion.svg>
          ))}
          <div className="relative grid place-items-center">
            <Bloom size={190} delay={0} color="#dc1a8b" className="-top-20 -left-20" />
            <Bloom size={240} delay={0.2} color="#e98bb4" className="-right-28 -bottom-16" />
            <Bloom size={110} delay={0.45} color="#8d1650" className="-bottom-12 -left-14" />
            <motion.div className="relative h-[min(64vw,320px)] w-[min(64vw,320px)] overflow-hidden rounded-full shadow-[0_30px_90px_#c2096f40]"
              initial={{ clipPath: 'circle(0% at 50% 50%)', scale: 0.92 }} animate={{ clipPath: 'circle(72% at 50% 50%)', scale: 1 }} transition={{ duration: 1.5, delay: 0.7, ease: [0.6, 0, 0.2, 1] }}>
              <img src={import.meta.env.BASE_URL + "media/brand/logo-512.webp"} alt="Beauty by Hassnaa" className="h-full w-full" />
              <motion.span className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-champagne/60 to-transparent"
                initial={{ left: '-50%' }} animate={{ left: '150%' }} transition={{ duration: 1.1, delay: 2.1 }} />
            </motion.div>
          </div>
          <motion.p className="absolute bottom-24 px-6 text-center font-serif text-2xl text-wine italic"
            initial={{ opacity: 0, letterSpacing: '.5em' }} animate={{ opacity: 1, letterSpacing: '.08em' }} transition={{ duration: 1.6, delay: 1.5 }}>
            Beauty by Hassnaa
          </motion.p>
          <button onClick={() => setOpen(false)} className="absolute right-5 bottom-6 min-h-11 px-4 text-xs font-semibold tracking-[.2em] text-wine uppercase underline underline-offset-8">
            {t('skip')}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
