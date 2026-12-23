const COLORS = ['#ff6b5b', '#ffb347', '#fff3e6', '#ff5470', '#c77dff']

export function confettiRain(width, height, random) {
  return Array.from({ length: 110 }, () => ({
    kind: 'confetti', x: random() * width, y: -20 - random() * 120, vx: (random() - 0.5) * 60, vy: 120 + random() * 160, g: 20, drag: 1,
    life: height / 150 + 1.5, ttl: 3, size: 4 + random() * 4, rot: random() * 6, spin: (random() - 0.5) * 10, color: COLORS[Math.floor(random() * COLORS.length)], delay: random() * 1.2,
  }))
}
