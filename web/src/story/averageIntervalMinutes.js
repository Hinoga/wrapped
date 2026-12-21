export function averageIntervalMinutes(stats) {
  const awake = stats.per_hour.slice(8).reduce((sum, count) => sum + count, 0)
  const awakeShare = awake / stats.totals.messages
  const perDay = stats.totals.messages / stats.days_elapsed
  return Math.max(1, Math.round((16 * 60) / (perDay * awakeShare)))
}
