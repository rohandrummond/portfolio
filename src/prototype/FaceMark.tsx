import { useEffect, useRef, useState } from 'react'
import styles from './prototype.module.css'

const leanPerPx = 0.1
const maxLeanPx = 40
const catchUpMs = 120
const snapBackMs = 70
const restingDistancePx = 0.05
const canLeanQuery =
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export default function FaceMark({ canLean }: { canLean: boolean }) {
  const faceRef = useRef<HTMLImageElement>(null)
  const [isPressed, setIsPressed] = useState(false)
  const [spins, setSpins] = useState(0)
  // These outlive a change of lean, so the face carries on from where it was
  const leanRef = useRef({ x: 0, y: 0 })
  const mouseRef = useRef<{ clientX: number; clientY: number } | null>(null)

  useEffect(() => {
    const face = faceRef.current
    const anchor = face?.parentElement
    if (!face || !anchor || !window.matchMedia(canLeanQuery).matches) return

    const target = { x: 0, y: 0 }
    const lean = leanRef.current
    let frame = 0
    let lastTime = 0
    const settleMs = canLean ? catchUpMs : snapBackMs

    const step = (time: number) => {
      frame = 0
      // A frame's timestamp can be earlier than the mouse move that requested it
      const progress = 1 - Math.exp(-Math.max(0, time - lastTime) / settleMs)
      lastTime = time
      lean.x += (target.x - lean.x) * progress
      lean.y += (target.y - lean.y) * progress
      face.style.translate = `${lean.x}px ${lean.y}px`

      const distance = Math.hypot(target.x - lean.x, target.y - lean.y)
      if (distance > restingDistancePx) frame = requestAnimationFrame(step)
    }

    const leanTo = (x: number, y: number) => {
      target.x = x
      target.y = y
      if (frame) return
      lastTime = performance.now()
      frame = requestAnimationFrame(step)
    }

    const leanToMouse = () => {
      const mouse = mouseRef.current
      if (!mouse || !canLean) return leanTo(0, 0)

      const box = anchor.getBoundingClientRect()
      const awayX = mouse.clientX - box.x - box.width / 2
      const awayY = mouse.clientY - box.y - box.height / 2
      const scale = Math.min(leanPerPx, maxLeanPx / Math.hypot(awayX, awayY))
      leanTo(awayX * scale, awayY * scale)
    }
    const leanToPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      mouseRef.current = event
      leanToMouse()
    }
    const straighten = () => {
      mouseRef.current = null
      leanToMouse()
    }

    leanToMouse()
    window.addEventListener('pointermove', leanToPointer)
    document.documentElement.addEventListener('pointerleave', straighten)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', leanToPointer)
      document.documentElement.removeEventListener('pointerleave', straighten)
    }
  }, [canLean])

  const release = () => setIsPressed(false)

  return (
    <span
      className={styles.faceMark}
      data-pressed={isPressed}
      onPointerDown={() => {
        setIsPressed(true)
        setSpins((count) => count + 1)
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={release}
    >
      <img
        ref={faceRef}
        src="/images/notion-face.png"
        alt=""
        width="44"
        height="44"
        draggable={false}
        style={{ rotate: `${spins * 360}deg` }}
      />
    </span>
  )
}
