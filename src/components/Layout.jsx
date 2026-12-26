import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Instagram, MapPin, Menu, MessageCircle, X } from './icons'
import { useTranslation } from 'react-i18next'
import { LANGS } from '../i18n'
import { DIRECTIONS, SITE } from '../data/site'
import { BookButton } from './ui'

const LINKS = [['/', 'home'], ['/services', 'services'], ['/nails', 'nails'], ['/hair', 'hair'], ['/gallery', 'gallery'], ['/promotions', 'promotions'], ['/reservation', 'reservation'], ['/contact', 'contact']]

function Languages({ light }) {
  const { i18n, t } = useTranslation()
  return (
    <div role="group" aria-label={t('language')} dir="ltr" className="flex">
      {LANGS.map((l) => (
        <button key={l.code} onClick={() => i18n.changeLanguage(l.code)} lang={l.code === 'ary' ? 'ar-MA' : l.code} aria-label={l.label} title={l.label}
          aria-pressed={i18n.language === l.code} className="relative h-11 min-w-9 cursor-pointer text-xs font-semibold">
          <span className={i18n.language === l.code ? (light ? 'text-champagne' : 'text-fuchsia') : 'opacity-60'}>{l.short}</span>
          {i18n.language === l.code && <motion.span layoutId={light ? 'lang-m' : 'lang'} className="absolute inset-x-2 bottom-1.5 h-px bg-current" />}
        </button>
      ))}
    </div>
  )
}

export function Header() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const closeRef = useRef(null)
  const openRef = useRef(null)
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    document.documentElement.style.overflow = 'hidden'
    const main = document.getElementById('page')
    main.inert = true
    closeRef.current?.focus()
    return () => {
      removeEventListener('keydown', esc)
      document.documentElement.style.overflow = ''
      main.inert = false
      openRef.current?.focus()
    }
  }, [open])
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-wine/10 bg-ivory/90 backdrop-blur-md">
        <div className="wrap flex h-18 items-center justify-between gap-4">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <img src={import.meta.env.BASE_URL + "media/brand/logo-192.webp"} alt="Beauty by Hassnaa" width="52" height="52" className="rounded-full" />
            <span className="hidden font-serif text-xl text-wine italic sm:block" dir="ltr">Beauty by Hassnaa</span>
          </Link>
          <nav className="hidden items-center gap-6 xl:flex">
            {LINKS.slice(1).filter(([p]) => p !== '/reservation').map(([to, k]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `relative py-2 text-sm after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-fuchsia after:transition-transform after:duration-500 hover:after:scale-x-100 ${isActive ? 'text-fuchsia after:scale-x-100' : 'after:scale-x-0'}`}>{t(k)}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Languages />
            <Link to="/reservation" className="btn btn-solid !hidden !min-h-11 md:!inline-flex">{t('reserve')}</Link>
            <button ref={openRef} className="grid h-11 w-11 cursor-pointer place-items-center xl:hidden" onClick={() => setOpen(true)} aria-label={t('menu')} aria-expanded={open}><Menu /></button>
          </div>
        </div>
        <motion.div className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gradient-to-r from-fuchsia to-champagne rtl:origin-right" style={{ scaleX: scrollYProgress }} />
      </header>
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label={t('menu')} data-lenis-prevent className="fixed inset-0 z-[60] overflow-y-auto bg-wine-deep text-ivory"
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.65, ease: [0.7, 0, 0.2, 1] }}>
            <div className="wrap flex h-18 items-center justify-between">
              <Languages light />
              <button ref={closeRef} className="grid h-11 w-11 cursor-pointer place-items-center" onClick={() => setOpen(false)} aria-label={t('close')}><X /></button>
            </div>
            <nav className="wrap pt-4 pb-10">
              {LINKS.map(([to, k], i) => (
                <motion.div key={to} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.05 }}>
                  <NavLink to={to} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-baseline justify-between border-b border-ivory/15 py-3 font-serif text-4xl ${isActive ? 'text-champagne italic' : ''}`}>{t(k)}</NavLink>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="relative overflow-hidden bg-wine-deep pt-24 pb-28 text-ivory">
      <div className="wrap">
        <p className="display max-w-3xl text-5xl md:text-7xl">{t('footerLine')}</p>
        <div className="mt-10"><BookButton /></div>
        <div className="mt-20 grid gap-10 border-t border-ivory/15 pt-10 md:grid-cols-[auto_1fr_auto] md:items-start">
          <img src={import.meta.env.BASE_URL + "media/brand/logo-192.webp"} alt="Beauty by Hassnaa" width="96" height="96" loading="lazy" className="rounded-full" />
          <nav className="grid grid-cols-2 gap-x-8 text-sm sm:grid-cols-4 md:px-8">
            {LINKS.map(([to, k]) => <Link key={to} to={to} className="py-2 opacity-75 transition hover:text-champagne hover:opacity-100">{t(k)}</Link>)}
          </nav>
          <div className="space-y-3 text-sm">
            <a className="flex items-center gap-3 hover:text-champagne" href={SITE.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} /><bdi dir="ltr">{SITE.phoneDisplay}</bdi></a>
            <a className="flex items-center gap-3 hover:text-champagne" href={SITE.instagram} target="_blank" rel="noreferrer"><Instagram size={17} /><bdi dir="ltr">@beautybyhassna</bdi></a>
            <a className="flex items-center gap-3 hover:text-champagne" href={DIRECTIONS} target="_blank" rel="noreferrer"><MapPin size={17} />{t('directions')}</a>
          </div>
        </div>
        <p className="mt-12 text-xs opacity-50">© {new Date().getFullYear()} Beauty by Hassnaa. {t('rights')}</p>
      </div>
    </footer>
  )
}

export function FloatingWhatsApp() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  if (pathname === '/reservation') return null
  return (
    <motion.a href={SITE.whatsapp} target="_blank" rel="noreferrer" aria-label={t('whatsapp')}
      className="fixed end-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid h-14 w-14 place-items-center rounded-full border border-champagne bg-fuchsia text-white shadow-xl"
      initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, type: 'spring' }} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}>
      <MessageCircle />
    </motion.a>
  )
}
