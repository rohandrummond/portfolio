import { useEffect, useRef } from 'react'
import { createClickInk } from './clickInk.ts'
import { cellPx, createPaint } from './inkGrid.ts'
import { createInkTrail } from './inkTrail.ts'
import styles from './prototype.module.css'
import { createShedInk } from './shedInk.ts'

export default function PixelInk() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const trail = createInkTrail()
    const shedInk = createShedInk()
    const clickInk = createClickInk()
    const paint = createPaint(context)
    const listeners = new AbortController()
    const { signal } = listeners
    let frame = 0

    const fitToWindow = () => {
      canvas.width = Math.ceil(window.innerWidth / cellPx)
      canvas.height = Math.ceil(window.innerHeight / cellPx)
      canvas.style.width = `${canvas.width * cellPx}px`
      canvas.style.height = `${canvas.height * cellPx}px`
    }

    const draw = (time: number) => {
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = getComputedStyle(canvas).color
      const isTrailLeft = trail.draw(paint, time)
      const isShedInkLeft = shedInk.draw(paint, time)
      const isClickInkLeft = clickInk.draw(paint, time)
      frame = isTrailLeft || isShedInkLeft || isClickInkLeft ? requestAnimationFrame(draw) : 0
    }
    const startDrawing = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const strokeTo = (point: { clientX: number; clientY: number }) => {
      trail.strokeTo(point.clientX, point.clientY)
      startDrawing()
    }
    const followMouse = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      if (event.target instanceof Element && event.target.closest('a, button')) trail.lift()
      else strokeTo(event)
    }
    const startTouch = (event: TouchEvent) => {
      trail.lift()
      strokeTo(event.touches[0])
    }
    const followTouch = (event: TouchEvent) => strokeTo(event.touches[0])

    const shedFromControl = (event: PointerEvent) => {
      const control =
        event.target instanceof Element ? event.target.closest<HTMLElement>('a, button') : null
      if (!control) return
      // Moving between the parts of one control, such as its icon, is not a new hover
      if (event.relatedTarget instanceof Node && control.contains(event.relatedTarget)) return
      shedInk.shedFrom(control)
      startDrawing()
    }

    const press = (event: PointerEvent) => {
      if (event.button !== 0) return
      clickInk.splat(event.clientX, event.clientY)
      startDrawing()
    }
    const pressWithMouse = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') press(event)
    }
    // A finger going down may be the start of a scroll, so touch waits for the full tap
    const pressWithTap = (event: PointerEvent) => {
      if (event.pointerType === 'touch') press(event)
    }

    fitToWindow()
    window.addEventListener('resize', fitToWindow, { signal })
    window.addEventListener('pointermove', followMouse, { signal })
    window.addEventListener('pointerover', shedFromControl, { signal })
    window.addEventListener('pointerdown', pressWithMouse, { signal })
    window.addEventListener('click', pressWithTap, { signal })
    document.documentElement.addEventListener('pointerleave', () => trail.lift(), { signal })
    // Browsers cancel pointer events once a touch starts scrolling, but touch events carry on
    window.addEventListener('touchstart', startTouch, { passive: true, signal })
    window.addEventListener('touchmove', followTouch, { passive: true, signal })
    return () => {
      cancelAnimationFrame(frame)
      listeners.abort()
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.pixelInk} aria-hidden="true" />
}
