import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { CaseStudy as Project } from '../content/portfolio'
import { CaseStudy } from './CaseStudy'
import { Button } from './Button'

export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const [loadImages, setLoadImages] = useState(false)
  const track = useRef<HTMLDivElement>(null)
  const previous = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setLoadImages(true); observer.disconnect() }
    }, { rootMargin: '400px' })
    observer.observe(track.current!)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const root = track.current!
    let timer = 0
    let touching = false
    function settle() {
      clearTimeout(timer)
      const index = Math.max(0, Math.min(root.children.length - 1, Math.round(root.scrollLeft / root.clientWidth)))
      const slide = root.children[index] as HTMLElement
      if (root.contains(document.activeElement) && !slide.contains(document.activeElement)) root.focus({ preventScroll: true })
      setActive(index)
      // Keep the selected card fully aligned if a native gesture stops between snap points.
      if (Math.abs(root.scrollLeft - slide.offsetLeft) > 1) root.scrollTo({ left: slide.offsetLeft, behavior: 'instant' })
    }
    function fallback() { clearTimeout(timer); if (!touching) timer = window.setTimeout(settle, 180) }
    function beginTouch() { touching = true; clearTimeout(timer) }
    function endTouch() { touching = false; fallback() }
    root.addEventListener('scrollend', settle)
    root.addEventListener('scroll', fallback, { passive: true })
    root.addEventListener('touchstart', beginTouch, { passive: true })
    root.addEventListener('touchend', endTouch, { passive: true })
    root.addEventListener('touchcancel', endTouch, { passive: true })
    return () => {
      root.removeEventListener('scrollend', settle)
      root.removeEventListener('scroll', fallback)
      root.removeEventListener('touchstart', beginTouch)
      root.removeEventListener('touchend', endTouch)
      root.removeEventListener('touchcancel', endTouch)
      clearTimeout(timer)
    }
  }, [])

  function move(index: number) {
    const target = Math.max(0, Math.min(projects.length - 1, index))
    const root = track.current!
    const slide = root.children[target] as HTMLElement
    if (root.contains(document.activeElement) || (target === 0 && document.activeElement === previous.current) || (target === projects.length - 1 && document.activeElement === next.current)) root.focus({ preventScroll: true })
    root.scrollTo({ left: slide.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return <div className="project-carousel" role="region" aria-roledescription={t('project.carouselRole')} aria-label={t('project.carousel')}
    onKeyDown={event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(active + (event.key === 'ArrowRight' ? 1 : -1)) }
    }}>
    <div className="carousel-toolbar"><p>{t('project.instructions')}</p><div className="carousel-controls">
      <Button ref={previous} className="secondary carousel-arrow" aria-label={t('project.previous')} disabled={active === 0} onClick={() => move(active - 1)}>←</Button>
      <span role="status" aria-live="polite" aria-atomic="true">{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
      <Button ref={next} className="secondary carousel-arrow" aria-label={t('project.next')} disabled={active === projects.length - 1} onClick={() => move(active + 1)}>→</Button>
    </div></div>
    <div ref={track} className="carousel-track" tabIndex={0} aria-label={t('project.carousel')}>
      {projects.map((project, index) => <div className="project-slide" data-index={index} key={project.id} aria-hidden={active !== index} role="group" aria-roledescription={t('project.slideRole')} aria-label={`${t('project.slide')} ${index + 1} / ${projects.length}`}>
        <CaseStudy project={project} inactive={active !== index} loadImage={loadImages} />
      </div>)}
    </div>
  </div>
}
