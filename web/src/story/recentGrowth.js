export function recentGrowth(perMonth, sinceMonth = '09') {
  const rate = (months) => months.reduce((sum, month) => sum + month.messages, 0) / months.reduce((sum, month) => sum + month.days, 0)
  const before = perMonth.filter((month) => month.month.slice(5) < sinceMonth)
  const since = perMonth.filter((month) => month.month.slice(5) >= sinceMonth)
  if (!before.length || !since.length) return 0
  return Math.round((rate(since) / rate(before) - 1) * 100)
}
