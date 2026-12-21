import { MONTH_NAMES } from './monthNames.js'

export function formatShortDate(iso) {
  const [, month, day] = iso.split('-').map(Number)
  return `${day} ${MONTH_NAMES[month - 1].slice(0, 3)}`
}
