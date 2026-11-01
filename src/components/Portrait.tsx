import { useTranslation } from 'react-i18next'

export function Portrait() {
  const { t } = useTranslation()
  return (
    <figure className="portrait" aria-label={t('portraitLabel')}>
      <picture>
        <source
          type="image/webp"
          srcSet="/images/portrait/portrait-384.webp 384w, /images/portrait/portrait-640.webp 640w, /images/portrait/portrait-768.webp 768w"
          sizes="(min-width: 1024px) 380px, (min-width: 600px) 320px, min(280px, calc(100vw - 48px))"
        />
        <img
          src="/images/portrait/portrait-fallback.jpg"
          alt={t('portraitAlt')}
          width="768"
          height="960"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
    </figure>
  )
}
