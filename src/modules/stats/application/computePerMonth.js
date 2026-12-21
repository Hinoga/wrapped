import { dayNumber } from './dayNumber.js'
import { dateOfDayNumber } from './dateOfDayNumber.js'

export function computePerMonth(daily) {
  const first = dayNumber(daily.start)
  const months = new Map()
  daily.counts.forEach((count, offset) => {
    const month = dateOfDayNumber(first + offset).slice(0, 7)
    const entry = months.get(month) ?? { month, messages: 0, days: 0 }
    entry.messages += count
    entry.days += 1
    months.set(month, entry)
  })
  return [...months.values()]
}
