import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ALL_SERVICES, HAIR_SERVICES, SERVICES } from '../data/services'
import { waLink } from '../data/site'
import { Price } from '../components/blocks'
import { Title } from '../components/ui'
import { Check, MessageCircle, Plus } from '../components/icons'

const KEY = 'bbh-booking'
const empty = { services: [], date: '', time: '', name: '', phone: '', message: '' }
const load = () => { try { return { ...empty, ...JSON.parse(sessionStorage.getItem(KEY)) } } catch { return empty } }
const pad = (n) => String(n).padStart(2, '0')
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` }
const nowTime = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}` }

function validate(step, f) {
  const e = {}
  if (step === 0 && !f.services.length) e.services = 'errServices'
  if (step === 1) {
    if (!f.date || f.date < today()) e.date = 'errDate'
    if (!f.time || (f.date === today() && f.time <= nowTime())) e.time = 'errTime'
  }
  if (step === 2) {
    if (f.name.trim().length < 3) e.name = 'errName'
    const digits = f.phone.replace(/[\s().-]/g, '')
    if (!/^(\+|00)?\d{9,15}$/.test(digits)) e.phone = 'errPhone'
  }
  return e
}

function Field({ label, error, children }) {
  const { t } = useTranslation()
  return (
    <label className="block">
      <span className="text-xs font-semibold tracking-widest text-wine uppercase">{label}</span>
      {children}
      {error && <span role="alert" className="mt-2 block text-sm font-semibold text-fuchsia">{t(error)}</span>}
    </label>
  )
}

export default function Reservation() {
  const { t, i18n } = useTranslation()
  const [params, setParams] = useSearchParams()
  const [form, setForm] = useState(() => {
    const f = load()
    const id = params.get('service')
    if (ALL_SERVICES.some((s) => s.id === id) && !f.services.includes(id)) f.services = [...f.services, id]
    return f
  })
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const panel = useRef(null)
  const moved = useRef(false)

  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(form)) } catch {} }, [form])
  useEffect(() => { if (params.has('service')) setParams({}, { replace: true }) }, [params, setParams])

  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })) }
  const toggle = (id) => set('services', form.services.includes(id) ? form.services.filter((x) => x !== id) : [...form.services, id])

  const chosen = ALL_SERVICES.filter((s) => form.services.includes(s.id))
  const total = chosen.reduce((n, s) => n + (s.price || 0), 0)
  const hasUnpriced = chosen.some((s) => s.price == null)
  const hasPriced = chosen.some((s) => s.price != null)
  const niceDate = form.date ? new Intl.DateTimeFormat(i18n.language === 'ary' ? 'ar-MA' : i18n.language, { dateStyle: 'full' }).format(new Date(`${form.date}T12:00`)) : ''

  const totalText = [hasPriced && `${total} MAD`, hasUnpriced && t('plusRequest')].filter(Boolean).join(' ')
  const message = [
    t('waHello'), '',
    `*${t('waServices')}*`,
    ...chosen.map((s) => `• ${t(`s_${s.id}`)} — ${s.price != null ? `${s.price} MAD` : t('onRequest')}`), '',
    `*${t('total')}:* ${totalText}`,
    `*${t('waDate')}:* ${niceDate}`,
    `*${t('waTime')}:* ${form.time}`, '',
    `*${t('waName')}:* ${form.name.trim()}`,
    `*${t('waPhone')}:* ${form.phone.trim()}`,
    ...(form.message.trim() ? [`*${t('waMessage')}:* ${form.message.trim()}`] : []), '',
    t('waConfirm'),
  ].join('\n')

  const go = (n) => {
    moved.current = true
    setErrors({})
    setStep(n)
    window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo(0, 0)
  }
  const submit = (e) => {
    e.preventDefault()
    const err = validate(step, form)
    setErrors(err)
    if (!Object.keys(err).length) go(step + 1)
  }
  const send = () => {
    // revalidate: the chosen time may have passed since step 2
    for (const i of [0, 1, 2]) {
      const err = validate(i, form)
      if (Object.keys(err).length) { setStep(i); setErrors(err); return }
    }
    window.open(waLink(message), '_blank', 'noopener')
    go(4)
  }

  const steps = [1, 2, 3, 4, 5].map((n) => t(`step${n}`))
  const Row = ({ label, value, to }) => (
    <div className="flex items-start justify-between gap-4 border-b border-wine/15 py-4">
      <div><dt className="text-xs tracking-widest uppercase opacity-60">{label}</dt><dd className="mt-1 whitespace-pre-line">{value}</dd></div>
      <button type="button" onClick={() => go(to)} className="min-h-11 cursor-pointer text-sm text-fuchsia underline underline-offset-4">{t('edit')}</button>
    </div>
  )

  return (
    <div className="grain min-h-svh pt-28 pb-24 md:pt-36">
      <div className="wrap grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
        <aside>
          <p className="kicker text-fuchsia">{t('reservation')}</p>
          <Title as="h1" text={t('resTitle')} className="mt-5 text-5xl text-wine md:text-7xl" />
          <p className="mt-6 max-w-sm border-s-2 border-champagne ps-4 text-sm leading-relaxed">{t('resNotice')}</p>
          {chosen.length > 0 && (
            <div className="mt-10 hidden bg-wine p-8 text-ivory lg:block">
              {chosen.map((s) => <p key={s.id} className="flex justify-between gap-4 py-1 text-sm"><span>{t(`s_${s.id}`)}</span><Price value={s.price} /></p>)}
              <p className="mt-4 flex items-baseline justify-between border-t border-ivory/20 pt-4"><span>{t('total')}</span>{hasPriced && <Price value={total} className="text-4xl text-champagne" />}</p>
              {hasUnpriced && <p className="text-xs opacity-70">{t('plusRequest')}</p>}
            </div>
          )}
        </aside>

        <section>
          <ol className="grid grid-cols-5 gap-2">
            {steps.map((label, i) => (
              <li key={label} aria-current={i === step ? 'step' : undefined}>
                <div className="h-0.5 bg-wine/15"><motion.div className="h-full bg-fuchsia" initial={false} animate={{ width: i <= step ? '100%' : '0%' }} transition={{ duration: 0.6 }} /></div>
                <span className={`mt-2 block text-[.7rem] ${i === step ? 'font-semibold text-fuchsia' : 'opacity-50'}`}>{i + 1}<span className="hidden sm:inline"> · {label}</span></span>
              </li>
            ))}
          </ol>

          <AnimatePresence mode="wait">
            <motion.div key={step} ref={panel} tabIndex={-1} className="pt-10 outline-none" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}
              onAnimationComplete={(a) => a.opacity === 1 && moved.current && panel.current?.focus({ preventScroll: true })}>
              {step < 3 && (
                <form onSubmit={submit} noValidate>
                  <h2 className="font-serif text-3xl text-wine md:text-4xl">{step === 0 ? t('chooseServices') : steps[step]}</h2>
                  {step === 0 && (
                    <>
                      {[[SERVICES, 'menuKicker'], [HAIR_SERVICES, 'hair']].map(([list, k]) => (
                        <fieldset key={k} className="mt-8">
                          <legend className="kicker text-fuchsia">{t(k)}</legend>
                          <div className="mt-3">
                            {list.map((s) => {
                              const on = form.services.includes(s.id)
                              return (
                                <label key={s.id} className={`flex min-h-16 cursor-pointer items-center gap-4 border-b border-wine/15 px-3 py-3 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-fuchsia ${on ? 'bg-blush' : 'hover:bg-blush/50'}`}>
                                  <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(s.id)} />
                                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition ${on ? 'border-fuchsia bg-fuchsia text-white' : 'border-wine/30'}`}>{on ? <Check size={15} /> : <Plus size={15} />}</span>
                                  <span className="flex-1 font-serif text-xl">{t(`s_${s.id}`)}</span>
                                  <Price value={s.price} className="text-end text-2xl" />
                                </label>
                              )
                            })}
                          </div>
                        </fieldset>
                      ))}
                      {errors.services && <p role="alert" className="mt-4 font-semibold text-fuchsia">{t(errors.services)}</p>}
                    </>
                  )}
                  {step === 1 && (
                    <div className="mt-8 grid gap-8 sm:grid-cols-2">
                      <Field label={t('chooseDate')} error={errors.date}><input type="date" className="field" min={today()} value={form.date} onChange={(e) => set('date', e.target.value)} /></Field>
                      <Field label={t('chooseTime')} error={errors.time}><input type="time" className="field" value={form.time} onChange={(e) => set('time', e.target.value)} /></Field>
                      <p className="text-sm opacity-70 sm:col-span-2">{t('timeNote')}</p>
                    </div>
                  )}
                  {step === 2 && (
                    <div className="mt-8 grid gap-8">
                      <Field label={t('name')} error={errors.name}><input className="field" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} /></Field>
                      <Field label={t('phone')} error={errors.phone}><input className="field rtl:text-right" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={form.phone} onChange={(e) => set('phone', e.target.value)} /></Field>
                      <Field label={t('message')}><textarea className="field resize-y" rows="3" maxLength="500" value={form.message} onChange={(e) => set('message', e.target.value)} /></Field>
                    </div>
                  )}
                  {chosen.length > 0 && (
                    <p className="mt-8 flex items-baseline justify-between lg:hidden"><span>{t('total')}{hasUnpriced && <small className="block opacity-70">{t('plusRequest')}</small>}</span>{hasPriced && <Price value={total} className="text-4xl text-fuchsia" />}</p>
                  )}
                  <div className="mt-10 flex justify-between gap-4">
                    {step > 0 ? <button type="button" className="btn text-wine" onClick={() => go(step - 1)}>{t('back')}</button> : <span />}
                    <button type="submit" className="btn btn-solid">{t('continue')}</button>
                  </div>
                </form>
              )}
              {step === 3 && (
                <>
                  <h2 className="font-serif text-4xl text-wine">{t('step4')}</h2>
                  <dl className="mt-6">
                    <Row label={t('waServices')} value={chosen.map((s) => `${t(`s_${s.id}`)} — ${s.price != null ? `${s.price} MAD` : t('onRequest')}`).join('\n')} to={0} />
                    <Row label={t('step2')} value={`${niceDate} · ${form.time}`} to={1} />
                    <Row label={t('step3')} value={[form.name, form.phone, form.message].filter(Boolean).join('\n')} to={2} />
                  </dl>
                  <div className="mt-6 flex items-baseline justify-between"><span className="font-serif text-3xl">{t('total')}</span><span className="text-end">{hasPriced && <Price value={total} className="block text-5xl text-fuchsia" />}{hasUnpriced && <small>{t('plusRequest')}</small>}</span></div>
                  <p className="mt-6 text-sm opacity-75">{t('resNotice')}</p>
                  <div className="mt-8 flex flex-wrap justify-between gap-4">
                    <button className="btn text-wine" onClick={() => go(2)}>{t('back')}</button>
                    <button className="btn btn-solid" onClick={send}><MessageCircle size={17} />{t('send')}</button>
                  </div>
                </>
              )}
              {step === 4 && (
                <div className="py-8 text-center">
                  <motion.div className="relative mx-auto h-36 w-36" initial={{ scale: 0.6, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', delay: 0.2 }}>
                    <img src={import.meta.env.BASE_URL + "media/brand/logo-192.webp"} alt="" className="h-full w-full rounded-full" />
                    {Array.from({ length: 10 }, (_, i) => (
                      <motion.span key={i} className="absolute top-1/2 left-1/2 h-4 w-3 rounded-[80%_0_80%_0] bg-fuchsia/70"
                        initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: Math.cos((i * Math.PI) / 5) * 130, y: Math.sin((i * Math.PI) / 5) * 130, rotate: 220, opacity: 0 }} transition={{ duration: 1.6, delay: 0.3 }} />
                    ))}
                  </motion.div>
                  <h2 className="display mt-10 text-5xl text-wine">{t('sentTitle')}</h2>
                  <p className="mx-auto mt-5 max-w-md">{t('sentText')}</p>
                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <a className="btn btn-solid" href={waLink(message)} target="_blank" rel="noreferrer">{t('reopen')}</a>
                    <button className="btn text-wine" onClick={() => { setForm(empty); go(0) }}>{t('newBooking')}</button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </div>
  )
}
