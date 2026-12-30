import { type RefObject, useEffect } from 'react'
import { randomGlyph, reshuffleMs } from './glyphs.ts'

const resolveMs = 900

export function useLinkScramble(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return

    const restoreByLink = new Map<HTMLAnchorElement, () => void>()

    const scramble = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return
      // Only the nav is set in letters of one width, so only there can they change without a nudge
      const link = event.target.closest<HTMLAnchorElement>('nav a')
      if (!link || restoreByLink.has(link)) return
      if (event.relatedTarget instanceof Node && link.contains(event.relatedTarget)) return

      const label = Array.from(link.childNodes).find((node) => node instanceof Text)
      if (!label) return

      const original = label.data
      const start = performance.now()
      let frame = 0
      let lastDraw = 0

      const draw = (time: number) => {
        const settledCount = Math.floor(((time - start) / resolveMs) * original.length)
        if (settledCount >= original.length) {
          label.data = original
          link.style.width = ''
          restoreByLink.delete(link)
          return
        }
        if (time - lastDraw >= reshuffleMs) {
          lastDraw = time
          label.data =
            original.slice(0, settledCount) +
            original.slice(settledCount).replace(/\S/g, randomGlyph)
        }
        frame = requestAnimationFrame(draw)
      }

      link.style.width = `${link.getBoundingClientRect().width}px`
      restoreByLink.set(link, () => {
        cancelAnimationFrame(frame)
        label.data = original
        link.style.width = ''
      })
      frame = requestAnimationFrame(draw)
    }

    container.addEventListener('pointerover', scramble)
    return () => {
      container.removeEventListener('pointerover', scramble)
      restoreByLink.forEach((restore) => restore())
    }
  }, [containerRef])
}
