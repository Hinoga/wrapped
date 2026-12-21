export function atLeast(value) {
  const step = value >= 1000 ? 100 : value >= 100 ? 50 : 10
  return Math.floor(value / step) * step
}
