import { cellPx, type Paint } from './inkGrid.ts'

const pixelsPerCharacter = 4
const pixelsPerIcon = 12
const mostPixels = 56
const longestDelayMs = 300
const shortestFallMs = 400
const longestFallMs = 900
const driftPxPerMs = 0.02
const gravityPxPerMs2 = 0.0002

type FallingPixel = {
  x: number
  y: number
  drift: number
  startsAt: number
  fallMs: number
}

function drawLetters(context: CanvasRenderingContext2D, label: Text, bounds: DOMRect) {
  const { fontBoundingBoxAscent: ascent } = context.measureText(label.data)
  // A link can wrap, so each letter is drawn where the page put it
  const range = document.createRange()
  for (let index = 0; index < label.length; index++) {
    range.setStart(label, index)
    range.setEnd(label, index + 1)
    const letter = range.getBoundingClientRect()
    context.fillText(label.data[index], letter.left - bounds.left, letter.top - bounds.top + ascent)
  }
}

function drawIcon(context: CanvasRenderingContext2D, icon: SVGSVGElement, bounds: DOMRect) {
  const box = icon.getBoundingClientRect()
  const viewBox = icon.viewBox.baseVal
  context.save()
  context.translate(box.left - bounds.left, box.top - bounds.top)
  context.scale(box.width / viewBox.width, box.height / viewBox.height)
  icon.querySelectorAll('path').forEach((path) => {
    context.fill(new Path2D(path.getAttribute('d') ?? ''))
  })
  context.restore()
}

function findInkPixels(link: HTMLElement, labels: Text[], icons: SVGSVGElement[]) {
  const bounds = link.getBoundingClientRect()
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(bounds.width)
  canvas.height = Math.ceil(bounds.height)
  const context = canvas.getContext('2d')
  if (!context || canvas.width === 0 || canvas.height === 0) return []

  const { fontWeight, fontSize, fontFamily } = getComputedStyle(link)
  context.font = `${fontWeight} ${fontSize} ${fontFamily}`
  labels.forEach((label) => drawLetters(context, label, bounds))
  icons.forEach((icon) => drawIcon(context, icon, bounds))

  const { data } = context.getImageData(0, 0, canvas.width, canvas.height)
  const pixels: { x: number; y: number }[] = []
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const alpha = data[(y * canvas.width + x) * 4 + 3]
      if (alpha > 127) pixels.push({ x: bounds.left + x, y: bounds.top + y })
    }
  }
  return pixels
}

export function createShedInk() {
  let falling: FallingPixel[] = []

  return {
    shedFrom(link: HTMLElement) {
      const children = Array.from(link.childNodes)
      const labels = children.filter((child) => child instanceof Text)
      const icons = children.filter((child) => child instanceof SVGSVGElement)
      const inkPixels = findInkPixels(link, labels, icons)
      if (inkPixels.length === 0) return

      const time = performance.now()
      const letterCount = labels.reduce((total, label) => total + label.length, 0)
      const pixelCount = Math.min(
        mostPixels,
        letterCount * pixelsPerCharacter + icons.length * pixelsPerIcon,
      )
      for (let count = 0; count < pixelCount; count++) {
        const { x, y } = inkPixels[Math.floor(Math.random() * inkPixels.length)]
        falling.push({
          x,
          y,
          drift: (Math.random() * 2 - 1) * driftPxPerMs,
          startsAt: time + Math.random() * longestDelayMs,
          fallMs: shortestFallMs + Math.random() * (longestFallMs - shortestFallMs),
        })
      }
    },
    draw(paint: Paint, time: number) {
      falling = falling.filter((pixel) => time < pixel.startsAt + pixel.fallMs)
      falling.forEach((pixel) => {
        const fallenMs = time - pixel.startsAt
        if (fallenMs < 0) return
        const x = pixel.x + pixel.drift * fallenMs
        const y = pixel.y + (gravityPxPerMs2 * fallenMs ** 2) / 2
        paint(Math.round(x / cellPx), Math.round(y / cellPx), 1)
      })
      return falling.length > 0
    },
  }
}
