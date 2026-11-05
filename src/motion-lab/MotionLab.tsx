import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import './motion-lab.css'

type Palette = 'current' | 'pearl' | 'tech'
const copy = {
  pt: { title: 'Motion Lab · revisão local', palette: 'Proposta do tema claro', current: 'Atual · referência', micro: 'Microinterações', reveal: 'Revelação editorial', depth: 'Profundidade sutil', replay: 'Repetir entrada', note: 'As paletas se aplicam ao tema claro. Use o seletor de tema do site.', open: 'Abrir laboratório' },
  en: { title: 'Motion Lab · local review', palette: 'Light theme proposal', current: 'Current · reference', micro: 'Microinteractions', reveal: 'Editorial reveal', depth: 'Subtle depth', replay: 'Replay entrance', note: 'Palettes apply to light mode. Use the site theme selector.', open: 'Open lab' },
}

export function MotionLab() {
  const { i18n } = useTranslation()
  const text = copy[i18n.resolvedLanguage === 'en-US' ? 'en' : 'pt']
  const [palette, setPalette] = useState<Palette>(() => {
    const value = new URLSearchParams(location.search).get('palette')
    return value === 'pearl' || value === 'tech' ? value : 'current'
  })
  const [micro, setMicro] = useState(() => new URLSearchParams(location.search).get('micro') === '1')
  const [reveal, setReveal] = useState(() => new URLSearchParams(location.search).get('reveal') === '1')
  const [depth, setDepth] = useState(() => new URLSearchParams(location.search).get('depth') === '1')
  useEffect(() => {
    const root = document.documentElement
    root.dataset.lightPalette = palette
    root.dataset.labMicro = String(micro)
    root.dataset.labReveal = String(reveal)
    root.dataset.labDepth = String(depth)
    const url = new URL(location.href)
    for (const [key, value] of Object.entries({ palette, micro: micro ? '1' : '0', reveal: reveal ? '1' : '0', depth: depth ? '1' : '0' })) url.searchParams.set(key, value)
    history.replaceState(null, '', url)
  }, [palette, micro, reveal, depth])
  return <aside className="motion-lab" aria-label={text.title}>
    <details>
      <summary>{text.title}</summary>
      <div className="motion-lab-controls">
        <label>{text.palette}<select value={palette} onChange={event => setPalette(event.target.value as Palette)}><option value="current">{text.current}</option><option value="pearl">A · Editorial Pearl</option><option value="tech">B · Modern Tech</option></select></label>
        <label><input type="checkbox" checked={micro} onChange={event => setMicro(event.target.checked)} />{text.micro}</label>
        <label><input type="checkbox" checked={reveal} onChange={event => setReveal(event.target.checked)} />{text.reveal}</label>
        <label><input type="checkbox" checked={depth} onChange={event => setDepth(event.target.checked)} />{text.depth}</label>
        <button type="button" disabled={!reveal} onClick={() => {
          for (const animation of document.querySelector('.hero')?.getAnimations({ subtree: true }) ?? []) {
            if (animation instanceof CSSAnimation && animation.animationName.startsWith('lab-hero')) { animation.cancel(); animation.play() }
          }
        }}>{text.replay}</button>
        <p>{text.note}</p>
      </div>
    </details>
  </aside>
}

