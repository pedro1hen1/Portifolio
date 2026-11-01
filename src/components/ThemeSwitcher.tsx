import { useTranslation } from 'react-i18next'
import { useTheme, type ThemePreference } from '../useTheme'

export function ThemeSwitcher() {
  const { t } = useTranslation()
  const { preference, setPreference } = useTheme()
  return <label className="theme-switcher"><span>{t('theme')}</span>
    <select aria-label={t('theme')} value={preference} onChange={event => setPreference(event.target.value as ThemePreference)}>
      <option value="system">◐ {t('system')}</option><option value="light">☀ {t('light')}</option><option value="dark">☾ {t('dark')}</option>
    </select>
  </label>
}
