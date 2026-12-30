import { useEffect, useRef } from 'react'
import { randomGlyph, reshuffleMs } from './glyphs.ts'
import styles from './prototype.module.css'
import { mainRole, roles } from './roles.ts'

const changeMs = 500
const mainRoleHoldMs = 3000
const otherRoleHoldMs = 1500

export default function ChangingRole() {
  const roleRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = roleRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let current = 0
    let frame = 0
    let holdTimer = 0

    const glideToWidthOf = (target: string) => {
      const previous = element.textContent
      const startWidth = element.getBoundingClientRect().width
      element.textContent = target
      const targetWidth = element.getBoundingClientRect().width
      element.textContent = previous
      element.animate([{ width: `${startWidth}px` }, { width: `${targetWidth}px` }], {
        duration: changeMs,
        easing: 'ease-in-out',
      })
    }

    const changeTo = (target: string) => {
      glideToWidthOf(target)
      const startLength = element.textContent.length
      const start = performance.now()
      let lastDraw = 0
      const draw = (now: number) => {
        const progress = Math.min(1, Math.max(0, now - start) / changeMs)
        if (progress === 1) {
          element.textContent = target
          holdThenChange()
          return
        }
        if (now - lastDraw >= reshuffleMs) {
          lastDraw = now
          const length = Math.round(startLength + (target.length - startLength) * progress)
          const settledCount = Math.floor(target.length * progress)
          const unsettledCount = Math.max(0, length - settledCount)
          element.textContent =
            target.slice(0, settledCount) +
            Array.from({ length: unsettledCount }, randomGlyph).join('')
        }
        frame = requestAnimationFrame(draw)
      }
      frame = requestAnimationFrame(draw)
    }

    const holdThenChange = () => {
      const holdMs = roles[current] === mainRole ? mainRoleHoldMs : otherRoleHoldMs
      holdTimer = window.setTimeout(() => {
        current = (current + 1) % roles.length
        changeTo(roles[current])
      }, holdMs)
    }

    holdThenChange()
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(holdTimer)
      element.textContent = mainRole
    }
  }, [])

  return (
    <>
      <span className={styles.visuallyHidden}>{mainRole}</span>
      <span ref={roleRef} className={styles.role} aria-hidden="true">
        {mainRole}
      </span>
    </>
  )
}
