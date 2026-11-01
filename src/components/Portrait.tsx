export function Portrait() {
  return (
    <figure className="portrait" aria-label="Retrato profissional oficial">
      <picture>
        <source
          type="image/webp"
          srcSet="/images/portrait/portrait-384.webp 384w, /images/portrait/portrait-640.webp 640w, /images/portrait/portrait-768.webp 768w"
          sizes="(min-width: 488px) 440px, calc(100vw - 48px)"
        />
        <img
          src="/images/portrait/portrait-fallback.jpg"
          alt="Retrato profissional com blazer azul-marinho e camisa branca, em escritório com fundo desfocado."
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
