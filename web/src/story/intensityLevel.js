export function intensityLevel(count, max) {
  if (count === 0) return 0
  return Math.min(4, Math.ceil((count / max) * 4))
}
