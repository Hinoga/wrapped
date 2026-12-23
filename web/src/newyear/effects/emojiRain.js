const GLYPHS = ['🎆', '🥂', '✨', '💗', '🎉', '🍇']

export function emojiRain(width, height, random) {
  return Array.from({ length: 22 }, () => ({
    kind: 'emoji', glyph: GLYPHS[Math.floor(random() * GLYPHS.length)], x: random() * width, y: -30, vx: (random() - 0.5) * 30, vy: 90 + random() * 90, g: 10, drag: 1,
    life: height / 110 + 1.5, ttl: 3, size: 26 + random() * 16, delay: random() * 2,
  }))
}
