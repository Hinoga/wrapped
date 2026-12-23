export function catchPace(share) {
  const clamped = Math.min(1, Math.max(0, share))
  return { fall: 4.4 - 2.2 * clamped, gap: 760 - 400 * clamped }
}
