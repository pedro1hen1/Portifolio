export function attachDataFlowMotion(field: SVGSVGElement) {
  const host = field.closest<HTMLElement>('[data-dataflow-host]')
  if (!host) return () => {}

  const capability = matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  const styles = getComputedStyle(field)
  const amplitudeX = Number.parseFloat(styles.getPropertyValue('--motion-amplitude-x')) || 8
  const amplitudeY = Number.parseFloat(styles.getPropertyValue('--motion-amplitude-y')) || 5
  const followMs = Number.parseFloat(styles.getPropertyValue('--motion-follow-ms')) || 110
  let bounds: { left: number; top: number; width: number; height: number } | undefined
  let frame = 0
  let lastTime = 0
  let x = 0
  let y = 0
  let targetX = 0
  let targetY = 0

  const observer = new ResizeObserver(() => { bounds = undefined })

  function animate(time: number) {
    const elapsed = lastTime ? Math.min(time - lastTime, 64) : 1000 / 60
    lastTime = time
    const weight = 1 - Math.exp(-elapsed / followMs)
    x += (targetX - x) * weight
    y += (targetY - y) * weight
    const settled = Math.abs(targetX - x) < .015 && Math.abs(targetY - y) < .015
    if (settled) { x = targetX; y = targetY }
    if (x === 0 && y === 0) field.style.removeProperty('transform')
    else field.style.transform = `translate3d(${x.toFixed(3)}px, ${y.toFixed(3)}px, 0)`
    frame = settled ? 0 : requestAnimationFrame(animate)
    if (settled) lastTime = 0
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(animate)
  }

  function cacheBounds() {
    const rect = host!.getBoundingClientRect()
    bounds = { left: rect.left + scrollX, top: rect.top + scrollY, width: rect.width, height: rect.height }
  }

  function move(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return
    if (!bounds) cacheBounds()
    if (!bounds!.width || !bounds!.height) return
    const clamp = (value: number) => Math.max(-1, Math.min(1, value))
    targetX = clamp((event.pageX - bounds!.left) / bounds!.width * 2 - 1) * amplitudeX
    targetY = clamp((event.pageY - bounds!.top) / bounds!.height * 2 - 1) * amplitudeY
    schedule()
  }

  function leave() {
    targetX = 0
    targetY = 0
    bounds = undefined
    schedule()
  }

  function stop() {
    host!.removeEventListener('pointerenter', cacheBounds)
    host!.removeEventListener('pointermove', move)
    host!.removeEventListener('pointerleave', leave)
    observer.disconnect()
    cancelAnimationFrame(frame)
    frame = 0
    lastTime = 0
    x = y = targetX = targetY = 0
    bounds = undefined
    field.style.removeProperty('transform')
  }

  function synchronize() {
    stop()
    if (!capability.matches) return
    observer.observe(host!)
    host!.addEventListener('pointerenter', cacheBounds, { passive: true })
    host!.addEventListener('pointermove', move, { passive: true })
    host!.addEventListener('pointerleave', leave, { passive: true })
  }

  capability.addEventListener('change', synchronize)
  synchronize()
  return () => {
    capability.removeEventListener('change', synchronize)
    stop()
  }
}
