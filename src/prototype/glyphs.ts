const pool = 'abcdefghijklmnopqrstuvwxyz0123456789#%&*+=/<>'

export const reshuffleMs = 45

export function randomGlyph() {
  return pool[Math.floor(Math.random() * pool.length)]
}
