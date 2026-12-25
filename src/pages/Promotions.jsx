import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { BookButton, Img, Parallax, Reveal, Title } from '../components/ui'
import { Price, Visual } from '../components/blocks'
import { PROMO_PRICE, SERVICES } from '../data/services'
import { ArrowUpRight } from '../components/icons'

export default function Promotions() {
  const { t } = useTranslation()
  return (
    <>
      <header className="overflow-hidden bg-fuchsia pt-32 pb-20 text-white md:pt-40">
        <div className="wrap grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="kicker">{t('promoKicker')}</p>
            <Title as="h1" text={t('promoTitle')} className="mt-6 text-6xl md:text-8xl" />
            <Reveal><Price value={PROMO_PRICE} className="mt-4 mb-[.25em] block text-[clamp(7rem,20vw,16rem)] leading-none italic" /></Reveal>
            <p className="mt-12 max-w-md opacity-90">{t('promoText')}</p>
            <div className="mt-8"><BookButton solid={false} /></div>
          </div>
          <div className="relative pb-16 md:col-span-5">
            <Parallax id="promo/facial" alt={t('s_facial')} className="arch aspect-[4/5]" eager />
            <div className="absolute -start-4 bottom-0 w-2/5 border-8 border-fuchsia"><Img id="promo/pedicure" alt={t('s_feet')} className="aspect-[4/5] !object-left" sizes="220px" /></div>
          </div>
        </div>
      </header>
      <section className="wrap py-24">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id}>
            <Link to={`/reservation?service=${s.id}`} className="group grid grid-cols-[5rem_1fr_auto] items-center gap-4 border-b border-wine/20 py-5 md:grid-cols-[9rem_1fr_auto_auto] md:gap-10">
              <div className="zoom aspect-[3/4] overflow-hidden [&_.kicker]:hidden [&_p]:text-sm"><Visual service={s} /></div>
              <div>
                <h2 className="font-serif text-2xl text-wine transition group-hover:text-fuchsia md:text-4xl">{t(`s_${s.id}`)}</h2>
                <p className="mt-1 max-w-md text-sm opacity-70">{t(`d_${s.id}`)}</p>
              </div>
              <Price value={s.price} className="text-3xl text-fuchsia md:text-5xl" />
              <span className="hidden items-center gap-2 text-xs tracking-widest uppercase md:flex">{t('reserve')}<ArrowUpRight size={16} className="transition group-hover:translate-x-1 rtl:-scale-x-100" /></span>
            </Link>
          </Reveal>
        ))}
      </section>
    </>
  )
}
