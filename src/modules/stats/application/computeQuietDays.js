import { dayNumber } from './dayNumber.js'
import { dateOfDayNumber } from './dateOfDayNumber.js'

export function computeQuietDays(daily, excludedDates, limit = 5) {
  const first = dayNumber(daily.start)
  const lastOffset = daily.counts.length - 1
  return daily.counts
    .map((count, offset) => ({ date: dateOfDayNumber(first + offset), count, offset }))
    .filter((day) => day.offset < lastOffset && day.count > 0 && !excludedDates.has(day.date))
    .sort((a, b) => a.count - b.count || a.date.localeCompare(b.date))
    .slice(0, limit)
    .map((day) => ({ date: day.date, count: day.count, next_day_count: daily.counts[day.offset + 1] }))
}
