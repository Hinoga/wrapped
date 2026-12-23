const TARGET_WINDOW_MS = 8000

export function catchTarget(order, elapsedMs) {
  return order[Math.floor(elapsedMs / TARGET_WINDOW_MS) % order.length]
}
