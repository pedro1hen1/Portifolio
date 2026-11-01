// Runs before styles and React, including when storage is unavailable.
(() => {
  let choice = 'system'
  try {
    const saved = localStorage.getItem('portfolio-theme')
    if (['light', 'dark', 'system'].includes(saved)) choice = saved
  } catch { /* Storage is optional. */ }
  const dark = matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = choice === 'system' ? (dark ? 'dark' : 'light') : choice
  document.documentElement.dataset.themePreference = choice
})()
