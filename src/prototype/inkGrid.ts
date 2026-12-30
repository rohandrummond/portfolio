export const cellPx = 2

const ditherSize = 4
const ditherThresholds = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(
  (rank) => (rank + 0.5) / 16,
)

export type Paint = (cellX: number, cellY: number, strength: number) => void

export function createPaint(context: CanvasRenderingContext2D): Paint {
  return (cellX, cellY, strength) => {
    const threshold = ditherThresholds[(cellY % ditherSize) * ditherSize + (cellX % ditherSize)]
    if (strength > threshold) context.fillRect(cellX, cellY, 1, 1)
  }
}
