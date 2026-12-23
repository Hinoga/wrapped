export function heartBurst(width, height, random) {
  const count = 80
  return Array.from({ length: count }, (_, index) => {
    const t = (index / count) * Math.PI * 2
    const dx = 16 * Math.sin(t) ** 3
    const dy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
    return { kind: 'spark', x: width / 2, y: height * 0.38, vx: dx * 11, vy: dy * 11, g: 60, drag: 0.97, life: 1.8 + random() * 0.4, ttl: 2.2, size: 3, color: '#ff5470', delay: 0 }
  })
}
