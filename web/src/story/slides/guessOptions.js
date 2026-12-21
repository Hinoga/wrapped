const DECOYS = [9, 13, 16, 21, 23, 11]

export function guessOptions(peak) {
  const decoys = DECOYS.filter((hour) => Math.abs(hour - peak) >= 3).slice(0, 3)
  return [peak, ...decoys].sort((a, b) => a - b)
}
