import { dayNumber } from './dayNumber.js'
import { dateOfDayNumber } from './dateOfDayNumber.js'

export function computeBusiestDays(messages, daily, excludedDates, limit = 5) {
  const first = dayNumber(daily.start)
  const ranked = daily.counts
    .map((count, offset) => ({ date: dateOfDayNumber(first + offset), count }))
    .filter((day) => !excludedDates.has(day.date))
    .sort((a, b) => b.count - a.count || a.date.localeCompare(b.date))
    .slice(0, limit)
  return ranked.map((day) => {
    const byHour = new Array(24).fill(0)
    for (const message of messages) if (message.date === day.date) byHour[message.hour] += 1
    return { ...day, by_hour: byHour }
  })
}
