import { MONTH_NAMES } from '../format/monthNames.js'

export function groupDaysByMonth(daily) {
  const [year, month, day] = daily.start.split('-').map(Number)
  const first = Date.UTC(year, month - 1, day)
  const months = []
  daily.counts.forEach((count, offset) => {
    const moment = new Date(first + offset * 86400000)
    const key = moment.toISOString().slice(0, 7)
    let group = months.at(-1)
    if (!group || group.key !== key) {
      group = { key, label: MONTH_NAMES[moment.getUTCMonth()].slice(0, 3), leading: (moment.getUTCDay() + 6) % 7, cells: [] }
      months.push(group)
    }
    group.cells.push({ date: moment.toISOString().slice(0, 10), count })
  })
  return months
}
