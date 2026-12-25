import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FloatingWhatsApp, Footer, Header } from './components/Layout'
import Intro from './components/Intro'
import Home from './pages/Home'

const PAGES = {
  '/services': ['services', lazy(() => import('./pages/Services'))],
  '/nails': ['nails', lazy(() => import('./pages/Nails'))],
  '/hair': ['hair', lazy(() => import('./pages/Hair'))],
  '/gallery': ['gallery', lazy(() => import('./pages/Gallery'))],
  '/promotions': ['promotions', lazy(() => import('./pages/Promotions'))],
  '/reservation': ['reservation', lazy(() => import('./pages/Reservation'))],
  '/contact': ['contact', lazy(() => import('./pages/Contact'))],
}
const NotFound = lazy(() => import('./pages/NotFound'))

function useSmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis()
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    return () => { gsap.ticker.remove(tick); lenis.destroy(); delete window.__lenis }
  }, [])
}

function Page({ pathname, children }) {
  useEffect(() => {
    // runs when the new page mounts, after the old one has left
    window.__lenis?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
    const id = setTimeout(() => ScrollTrigger.refresh(), 700)
    return () => clearTimeout(id)
  }, [pathname])
  return (
    <motion.div initial="enter" animate="in" exit="out">
      <motion.div variants={{ enter: { opacity: 0 }, in: { opacity: 1 }, out: { opacity: 0 } }} transition={{ duration: 0.4 }}>{children}</motion.div>
      <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[45] bg-wine"
        variants={{ enter: { scaleY: 1, originY: 0 }, in: { scaleY: 0, originY: 0 }, out: { scaleY: 1, originY: 1 } }} transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }} />
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()
  const { t, i18n } = useTranslation()
  useSmoothScroll()
  useEffect(() => {
    const key = location.pathname === '/' ? null : PAGES[location.pathname]?.[0] || 'notFound'
    document.title = key ? `${t(key)} — Beauty by Hassnaa` : `Beauty by Hassnaa — ${t('heroKicker')}`
    document.querySelector('meta[name="description"]').content = t('heroText')
    for (const [p, v] of [['og:title', document.title], ['og:description', t('heroText')]]) document.querySelector(`meta[property="${p}"]`).content = v
  }, [location.pathname, i18n.language, t])
  return (
    <MotionConfig reducedMotion="user">
      <Intro />
      <a href="#main" className="sr-only z-[70] bg-ivory p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">{t('skipContent')}</a>
      <Header />
      <div id="page">
        <main id="main">
          <AnimatePresence mode="wait">
            <Page key={location.pathname} pathname={location.pathname}>
              <Suspense fallback={<div className="min-h-svh" />}>
                <Routes location={location}>
                  <Route path="/" element={<Home />} />
                  {Object.entries(PAGES).map(([path, [, C]]) => <Route key={path} path={path} element={<C />} />)}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </Page>
          </AnimatePresence>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  )
}
