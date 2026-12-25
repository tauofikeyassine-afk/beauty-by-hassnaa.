import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useTranslation } from 'react-i18next'
import { src } from '../data/media'

gsap.registerPlugin(ScrollTrigger)
const ease = [0.2, 0.7, 0.2, 1]

export function Reveal({ children, delay = 0, y = 36, className, as = 'div' }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </M>
  )
}

// Word-by-word masked reveal (words, so Arabic letters stay joined)
export function Title({ text, as = 'h2', className = '', delay = 0 }) {
  const M = motion[as]
  return (
    <M className={`display ${className}`} initial="hide" whileInView="show" viewport={{ once: true }}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}>
      {text.split(' ').map((w, i) => (
        <span key={`${text}${i}`}>
          <span className="-my-[.12em] inline-block overflow-hidden py-[.12em] align-bottom">
            <motion.span className="inline-block" variants={{ hide: { y: '115%' }, show: { y: 0, transition: { duration: 0.95, ease } } }}>{w}</motion.span>
          </span>{' '}
        </span>
      ))}
    </M>
  )
}

export function Magnetic({ children }) {
  const reduce = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 14 })
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 14 })
  const move = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.25)
    y.set((e.clientY - r.top - r.height / 2) * 0.35)
  }
  return (
    <motion.span className="inline-block" style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}>
      {children}
    </motion.span>
  )
}

export function BookButton({ service, solid = true, label, className = '' }) {
  const { t } = useTranslation()
  return (
    <Magnetic>
      <Link to={service ? `/reservation?service=${service}` : '/reservation'} className={`btn ${solid ? 'btn-solid' : ''} ${className}`}>
        {label || t('reserve')}
      </Link>
    </Magnetic>
  )
}

export function Img({ id, alt = '', className = '', eager, sizes = '(max-width: 768px) 100vw, 50vw' }) {
  return (
    <img src={src(id)} srcSet={`${src(id, true)} 640w, ${src(id)} 1125w`} sizes={sizes} alt={alt}
      loading={eager ? 'eager' : 'lazy'} decoding="async" className={`h-full w-full object-cover ${className}`} />
  )
}

export function Parallax({ id, alt, className = '', eager, strength = 8, sizes }) {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current.firstChild, { yPercent: -strength }, {
        yPercent: strength, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [strength])
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-x-0 -inset-y-[10%]"><Img id={id} alt={alt} eager={eager} sizes={sizes} /></div>
    </div>
  )
}

export function Sprig({ className = '' }) {
  return (
    <svg viewBox="0 0 120 320" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <motion.path d="M60 320C52 240 80 190 56 120S66 40 60 4" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.4 }} />
      {[40, 90, 140, 190, 240].map((y, i) => (
        <motion.path key={y} initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.4 + i * 0.2 }}
          d={i % 2 ? `M62 ${y}c26-4 40-22 42-40-24 2-42 14-42 40Z` : `M60 ${y}c-26-4-40-22-42-40 24 2 42 14 42 40Z`} />
      ))}
    </svg>
  )
}

export function PageHead({ kicker, title, text, children, className = '' }) {
  return (
    <header className={`wrap pt-32 pb-14 md:pt-44 md:pb-20 ${className}`}>
      <Reveal><p className="kicker text-fuchsia">{kicker}</p></Reveal>
      <Title as="h1" text={title} className="mt-6 max-w-5xl text-[clamp(3.2rem,9vw,8rem)]" />
      {text && <Reveal delay={0.25}><p className="mt-7 max-w-md text-lg leading-relaxed opacity-75">{text}</p></Reveal>}
      {children}
    </header>
  )
}
