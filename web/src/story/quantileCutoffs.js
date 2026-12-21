const GROUPS = 6

export function quantileCutoffs(counts) {
  const active = counts.filter((count) => count > 0).sort((a, b) => a - b)
  return Array.from({ length: GROUPS - 1 }, (_, index) => active[Math.min(active.length - 1, Math.floor((active.length * (index + 1)) / GROUPS))])
}
