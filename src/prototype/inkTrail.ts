import { cellPx, type Paint } from './inkGrid.ts'

const lifetimeMs = 350
const minRadiusCells = 1.5
const maxRadiusCells = 5
const radiusCellsPerSpeed = 1.2
const peakStrength = 0.7
const speedSmoothing = 0.3
const longestSegmentMs = 50
const keyStride = 65536

type InkedCell = { x: number; y: number; strength: number; inkedAt: number }

function strengthAt(cell: InkedCell, time: number) {
  return cell.strength * (1 - Math.max(0, time - cell.inkedAt) / lifetimeMs)
}

export function createInkTrail() {
  const cells = new Map<number, InkedCell>()
  let lastPoint: { x: number; y: number; time: number } | null = null
  let speedPxPerMs = 0

  const stamp = (centreX: number, centreY: number, radius: number, time: number) => {
    for (let y = Math.ceil(centreY - radius); y <= centreY + radius; y++) {
      for (let x = Math.ceil(centreX - radius); x <= centreX + radius; x++) {
        const distance = Math.hypot(x - centreX, y - centreY)
        const strength = peakStrength * (1 - distance / radius)
        const key = y * keyStride + x
        const existing = cells.get(key)
        if (strength > 0 && (!existing || strength >= strengthAt(existing, time))) {
          cells.set(key, { x, y, strength, inkedAt: time })
        }
      }
    }
  }

  return {
    strokeTo(x: number, y: number) {
      const time = performance.now()
      const from = lastPoint
      lastPoint = { x, y, time }
      if (!from) return

      // The first move after a rest would otherwise count the rest as part of the stroke
      const startTime = Math.max(from.time, time - longestSegmentMs)
      const distancePx = Math.hypot(x - from.x, y - from.y)
      const speed = distancePx / Math.max(1, time - startTime)
      speedPxPerMs += (speed - speedPxPerMs) * speedSmoothing
      const radius = Math.min(maxRadiusCells, minRadiusCells + speedPxPerMs * radiusCellsPerSpeed)

      const steps = Math.max(1, Math.ceil(distancePx / cellPx))
      for (let step = 1; step <= steps; step++) {
        const progress = step / steps
        stamp(
          (from.x + (x - from.x) * progress) / cellPx,
          (from.y + (y - from.y) * progress) / cellPx,
          radius,
          startTime + (time - startTime) * progress,
        )
      }
    },
    lift() {
      lastPoint = null
      speedPxPerMs = 0
    },
    draw(paint: Paint, time: number) {
      cells.forEach((cell, key) => {
        const strength = strengthAt(cell, time)
        if (strength > 0) paint(cell.x, cell.y, strength)
        else cells.delete(key)
      })
      return cells.size > 0
    },
  }
}
