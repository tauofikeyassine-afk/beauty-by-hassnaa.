import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import dict from './dict'

export const LANGS = [
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ar', label: 'العربية', short: 'ع' },
  { code: 'ary', label: 'الدارجة', short: 'دا' },
]
const resources = Object.fromEntries(
  LANGS.map((l, i) => [l.code, { translation: Object.fromEntries(Object.entries(dict).map(([k, v]) => [k, v[i]])) }]),
)
let saved
try { saved = localStorage.getItem('bbh-lang') } catch {}
const apply = (lng) => {
  document.documentElement.lang = lng === 'ary' ? 'ar-MA' : lng
  document.documentElement.dir = lng === 'ar' || lng === 'ary' ? 'rtl' : 'ltr'
  try { localStorage.setItem('bbh-lang', lng) } catch {}
}
i18n.on('languageChanged', apply)
i18n.use(initReactI18next).init({
  resources,
  lng: LANGS.some((l) => l.code === saved) ? saved : 'fr',
  fallbackLng: 'fr',
  interpolation: { escapeValue: false },
})
export default i18n
