import { formatNumber } from '../format/formatNumber.js'
import { prefersReducedMotion } from './prefersReducedMotion.js'

const DURATION = 1800

export function runCounters(root) {
  for (const node of root.querySelectorAll('[data-count]')) {
    const target = Number(node.dataset.count)
    if (prefersReducedMotion()) {
      node.textContent = formatNumber(target)
      continue
    }
    const start = performance.now()
    const step = (now) => {
      const progress = Math.min(1, (now - start) / DURATION)
      node.textContent = formatNumber(target * (1 - Math.pow(1 - progress, 3)))
      if (progress < 1 && node.isConnected) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }
}
