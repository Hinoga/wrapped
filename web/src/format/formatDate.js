import { MONTH_NAMES } from './monthNames.js'

export function formatDate(date) {
  const [, month, day] = date.split('-').map(Number)
  return `${day} de ${MONTH_NAMES[month - 1]}`
}
