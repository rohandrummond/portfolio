import { cellPx, type Paint } from './inkGrid.ts'

const lifetimeMs = 500
const peakStrength = 0.9
const blotRadiusPx = 14
const dropCount = 18
const shortestReachPx = 16
const longestReachPx = 44

type Drop = { angle: number; reachPx: number; lifetimeMs: number }
type Splat = { x: number; y: number; time: number; drops: Drop[] }

function easeOut(progress: number) {
  return 1 - (1 - progress) ** 3
}

function drawBlot(paint: Paint, splat: Splat, elapsedMs: number) {
  const freshness = peakStrength * (1 - elapsedMs / lifetimeMs)
  const right = (splat.x + blotRadiusPx) / cellPx
  const bottom = (splat.y + blotRadiusPx) / cellPx
  for (let y = Math.ceil((splat.y - blotRadiusPx) / cellPx); y <= bottom; y++) {
    for (let x = Math.ceil((splat.x - blotRadiusPx) / cellPx); x <= right; x++) {
      const distancePx = Math.hypot(x * cellPx - splat.x, y * cellPx - splat.y)
      paint(x, y, freshness * Math.min(1, 2 - (2 * distancePx) / blotRadiusPx))
    }
  }
}

function drawDrops(paint: Paint, splat: Splat, elapsedMs: number) {
  splat.drops.forEach((drop) => {
    if (elapsedMs > drop.lifetimeMs) return
    const reachPx = drop.reachPx * easeOut(elapsedMs / drop.lifetimeMs)
    paint(
      Math.round((splat.x + Math.cos(drop.angle) * reachPx) / cellPx),
      Math.round((splat.y + Math.sin(drop.angle) * reachPx) / cellPx),
      1,
    )
  })
}

export function createClickInk() {
  let splats: Splat[] = []

  return {
    splat(x: number, y: number) {
      const drops = Array.from({ length: dropCount }, () => ({
        angle: Math.random() * 2 * Math.PI,
        reachPx: shortestReachPx + Math.random() * (longestReachPx - shortestReachPx),
        lifetimeMs: lifetimeMs * (0.5 + Math.random() / 2),
      }))
      splats.push({ x, y, time: performance.now(), drops })
    },
    draw(paint: Paint, time: number) {
      splats = splats.filter((splat) => time - splat.time < lifetimeMs)
      splats.forEach((splat) => {
        const elapsedMs = Math.max(0, time - splat.time)
        drawBlot(paint, splat, elapsedMs)
        drawDrops(paint, splat, elapsedMs)
      })
      return splats.length > 0
    },
  }
}
