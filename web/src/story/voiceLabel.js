import { formatDate } from '../format/formatDate.js'

export function voiceLabel(from, date, names) {
  return `${names[from]} · ${formatDate(date)}`
}
