import { useTranslation } from 'react-i18next'

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  return <div className="language-switcher" role="group" aria-label={t('language')}>
    <button type="button" lang="pt-BR" aria-label="PT-BR — Português brasileiro" aria-pressed={i18n.resolvedLanguage === 'pt-BR'} onClick={() => void i18n.changeLanguage('pt-BR')}>PT-BR</button>
    <span aria-hidden="true">/</span>
    <button type="button" lang="en-US" aria-label="EN — English" aria-pressed={i18n.resolvedLanguage === 'en-US'} onClick={() => void i18n.changeLanguage('en-US')}>EN</button>
  </div>
}
