import { useTranslation } from 'react-i18next'
import { PageHead, Reveal } from '../components/ui'
import { MapBlock } from '../components/blocks'
import { DIRECTIONS, SITE } from '../data/site'
import { ArrowUpRight } from '../components/icons'

export default function Contact() {
  const { t } = useTranslation()
  const rows = [['WhatsApp', SITE.phoneDisplay, SITE.whatsapp], ['Instagram', '@beautybyhassna', SITE.instagram], ['Google Maps', t('directions'), DIRECTIONS]]
  return (
    <>
      <PageHead kicker={t('contact')} title={t('contactTitle')} text={t('contactText')} />
      <section className="wrap pb-24">
        {rows.map(([label, value, href], i) => (
          <Reveal key={label} delay={i * 0.08}>
            <a href={href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 border-t border-wine/20 py-8 transition-colors hover:text-fuchsia">
              <div><p className="text-xs tracking-widest uppercase opacity-60">{label}</p><p className="mt-2 font-serif text-3xl md:text-6xl"><bdi>{value}</bdi></p></div>
              <ArrowUpRight className="shrink-0 transition-transform duration-500 group-hover:rotate-45" size={34} />
            </a>
          </Reveal>
        ))}
      </section>
      <MapBlock />
    </>
  )
}
