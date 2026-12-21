import { dayNumber } from './dayNumber.js'
import { dateOfDayNumber } from './dateOfDayNumber.js'

export function computeLongestStreak(daily) {
  const first = dayNumber(daily.start)
  let best = { startOffset: 0, days: 0 }
  let runStart = 0
  daily.counts.forEach((count, offset) => {
    if (count === 0) {
      runStart = offset + 1
      return
    }
    const days = offset - runStart + 1
    if (days > best.days) best = { startOffset: runStart, days }
  })
  return {
    start: dateOfDayNumber(first + best.startOffset),
    end: dateOfDayNumber(first + best.startOffset + best.days - 1),
    days: best.days,
  }
}
