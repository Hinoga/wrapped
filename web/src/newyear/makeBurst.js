const PALETTE = ['#ff6b5b', '#ffb347', '#fff3e6', '#ff5470', '#ffd166', '#c77dff']

export function makeBurst(x, y, random, { count = 70, speed = 230, delay = 0, color } = {}) {
  return Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2 + random() * 0.2
    const force = speed * (0.45 + random() * 0.65)
    return {
      kind: 'spark', x, y, vx: Math.cos(angle) * force, vy: Math.sin(angle) * force, g: 120, drag: 0.985,
      life: 1.1 + random() * 0.9, ttl: 2, size: 2 + random() * 2, color: color ?? PALETTE[Math.floor(random() * PALETTE.length)], delay,
    }
  })
}
