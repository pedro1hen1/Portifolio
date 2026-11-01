import { useEffect, useState } from 'react'

export type ThemePreference = 'system' | 'light' | 'dark'

export function useTheme() {
  const [preference, setPreference] = useState<ThemePreference>(() => {
    if (typeof document === 'undefined') return 'system'
    const saved = document.documentElement.dataset.themePreference
    return saved === 'dark' || saved === 'light' ? saved : 'system'
  })
  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: dark)')
    function apply() {
      const resolved = preference === 'system' ? (system.matches ? 'dark' : 'light') : preference
      document.documentElement.dataset.theme = resolved
      document.documentElement.dataset.themePreference = preference
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'dark' ? '#0B0E14' : '#F7F8F6')
    }
    apply()
    try { localStorage.setItem('portfolio-theme', preference) } catch { /* Optional preference. */ }
    if (preference === 'system') system.addEventListener('change', apply)
    return () => system.removeEventListener('change', apply)
  }, [preference])
  return { preference, setPreference }
}
