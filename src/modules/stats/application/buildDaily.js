import { dayNumber } from './dayNumber.js'
import { dateOfDayNumber } from './dateOfDayNumber.js'

export function buildDaily(messages, year) {
  const start = `${year}-01-01`
  const first = dayNumber(start)
  const last = dayNumber(messages.at(-1).date)
  const counts = new Array(last - first + 1).fill(0)
  for (const message of messages) counts[dayNumber(message.date) - first] += 1
  return { start, end: dateOfDayNumber(last), counts }
}
