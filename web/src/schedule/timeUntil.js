export function timeUntil(unlockDate, now) {
  const [year, month, day] = unlockDate.split('-').map(Number)
  const remaining = Math.max(0, new Date(year, month - 1, day).getTime() - now.getTime())
  return {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000),
  }
}
