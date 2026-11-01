import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import pt from './locales/pt-BR.json' with { type: 'json' }
import en from './locales/en-US.json' with { type: 'json' }

const english: typeof pt = en
let language = 'pt-BR'
try { if (localStorage.getItem('portfolio-language') === 'en-US') language = 'en-US' } catch { /* Optional preference. */ }

void i18n.use(initReactI18next).init({
  resources: { 'pt-BR': { translation: pt }, 'en-US': { translation: english } },
  lng: language, fallbackLng: 'pt-BR', supportedLngs: ['pt-BR', 'en-US'], load: 'currentOnly',
  initAsync: false, interpolation: { escapeValue: false }, react: { useSuspense: false },
})

function updateDocument(language: string) {
  document.documentElement.lang = language
  document.title = i18n.t('meta.title')
  for (const [selector, key] of [['meta[name="description"]', 'meta.description'], ['meta[property="og:title"]', 'meta.title'], ['meta[property="og:description"]', 'meta.description'], ['meta[property="og:locale"]', 'meta.locale']]) {
    document.querySelector(selector)?.setAttribute('content', i18n.t(key))
  }
  try { localStorage.setItem('portfolio-language', language) } catch { /* Optional preference. */ }
}
i18n.on('languageChanged', updateDocument)
if (typeof document !== 'undefined') updateDocument(language)

export default i18n
