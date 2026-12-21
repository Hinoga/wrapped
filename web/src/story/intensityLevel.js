export function intensityLevel(count, cutoffs) {
  if (count === 0) return 0
  return 1 + cutoffs.filter((cutoff) => count > cutoff).length
}
