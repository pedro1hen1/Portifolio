import { useEffect, useRef, useState } from 'react'
import type { EmblaCarouselType } from 'embla-carousel'
import { useTranslation } from 'react-i18next'
import type { CaseStudy as Project } from '../content/portfolio'
import { CaseStudy } from './CaseStudy'
import { Button } from './Button'

export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const { t } = useTranslation()
  const viewportRef = useRef<HTMLDivElement>(null)
  const api = useRef<EmblaCarouselType | null>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState<'next' | 'previous'>('next')
  const previousIndex = useRef(0)
  const [loadImages, setLoadImages] = useState(false)
  const [loaded, setLoaded] = useState<number[]>([])
  const track = useRef<HTMLDivElement>(null)
  // Imagens e Embla aguardam a proximidade da seção para não competir com o retrato na abertura.
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setLoaded([0, 1]); setLoadImages(true); observer.disconnect() }
    }, { rootMargin: '400px' })
    observer.observe(track.current!)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!loadImages) return
    let cancelled = false
    import('embla-carousel').then(({ default: EmblaCarousel }) => {
      if (cancelled) return
      const instance = EmblaCarousel(viewportRef.current!, {
        align: 'start', loop: false, slidesToScroll: 1, duration: 26, containScroll: false,
        breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
      })
      api.current = instance
      previousIndex.current = instance.selectedScrollSnap()
      instance.on('select', select).on('reInit', select).on('pointerUp', release)
      setReady(true)
      function select() {
        const index = instance.selectedScrollSnap()
        if (index !== previousIndex.current) setDirection(index > previousIndex.current ? 'next' : 'previous')
        previousIndex.current = index
        const root = track.current!
        // Mova o foco antes de tornar o slide anterior inert, evitando deixá-lo em um controle indisponível.
        if (root.contains(document.activeElement) && !root.children[index].contains(document.activeElement)) root.focus({ preventScroll: true })
        setActive(index)
        setLoaded(previous => [...new Set([...previous, index - 1, index, index + 1])])
      }
      function release() {
        // No modo reduzido, o gesto deve terminar alinhado ao slide, sem inércia residual.
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) instance.scrollTo(instance.selectedScrollSnap(), true)
      }
    }).catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true; api.current?.destroy(); api.current = null }
  }, [loadImages])

  function move(index: number) {
    api.current?.scrollTo(index, matchMedia('(prefers-reduced-motion: reduce)').matches)
  }

  return <div className={`project-carousel carousel-spotlight${failed ? ' is-static' : ''}`} data-direction={direction} role="region" aria-roledescription={t('project.carouselRole')} aria-label={t('project.carousel')}
    onKeyDown={event => {
      if (event.target === track.current && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) { event.preventDefault(); move(active + (event.key === 'ArrowRight' ? 1 : -1)) }
    }}>
    <div className="carousel-viewport" ref={viewportRef}>
      <div ref={track} className="carousel-track" tabIndex={0} aria-label={t('project.carousel')}>
        {projects.map((project, index) => <div className="project-slide" data-index={index} key={project.id} aria-hidden={!failed && active !== index} role="group" aria-roledescription={t('project.slideRole')} aria-label={`${t('project.slide')} ${index + 1} / ${projects.length}`}>
          <CaseStudy project={project} inactive={!failed && active !== index} loadImage={loadImages && (failed || loaded.includes(index))} />
        </div>)}
      </div>
    </div>
    <div className="carousel-toolbar"><div><p>{t('project.instructions')}</p><div className="project-selector" role="group" aria-label={t('project.carousel')}>{projects.map((project, index) => <button type="button" key={project.id} aria-pressed={active === index} disabled={!ready} onClick={() => move(index)}>{project.name}</button>)}</div></div><div className="carousel-controls">
      <Button className="secondary carousel-arrow" disabled={!ready} aria-label={t('project.previous')} aria-disabled={active === 0} onClick={() => { if (active > 0) move(active - 1) }}>&larr;</Button>
      <span className="carousel-position"><span role="status" aria-live="polite" aria-atomic="true">{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span><span className="carousel-dots" aria-hidden="true">{projects.map((project, index) => <i key={project.id} data-current={index === active} />)}</span></span>
      <Button className="secondary carousel-arrow" disabled={!ready} aria-label={t('project.next')} aria-disabled={active === projects.length - 1} onClick={() => { if (active < projects.length - 1) move(active + 1) }}>&rarr;</Button>
    </div></div>
  </div>
}
