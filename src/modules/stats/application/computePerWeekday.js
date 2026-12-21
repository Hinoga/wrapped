import { dayNumber } from './dayNumber.js'

export function computePerWeekday(daily) {
  const first = dayNumber(daily.start)
  const weekdays = Array.from({ length: 7 }, (_, weekday) => ({ weekday, messages: 0, occurrences: 0 }))
  daily.counts.forEach((count, offset) => {
    const weekday = (first + offset + 3) % 7
    weekdays[weekday].messages += count
    weekdays[weekday].occurrences += 1
  })
  return weekdays
}
