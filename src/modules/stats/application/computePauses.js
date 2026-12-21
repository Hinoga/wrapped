import { timestampOf } from './timestampOf.js'
import { dateOfDayNumber } from './dateOfDayNumber.js'

const HOUR = 3600000

export function computePauses(messages) {
  const over12h = []
  const over24h = []
  const ordered = messages.map(timestampOf).sort((a, b) => a - b)
  for (let index = 1; index < ordered.length; index += 1) {
    const gap = ordered[index] - ordered[index - 1]
    if (gap > 12 * HOUR) over12h.push(gap)
    if (gap > 24 * HOUR) {
      over24h.push({
        start: dateOfDayNumber(Math.floor(ordered[index - 1] / 86400000)),
        end: dateOfDayNumber(Math.floor(ordered[index] / 86400000)),
        days: Math.round((gap / (24 * HOUR)) * 10) / 10,
      })
    }
  }
  return { over_12h_count: over12h.length, over_24h: over24h }
}
