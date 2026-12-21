import { formatDate } from '../format/formatDate.js'

export function voiceLabel(from, date) {
  return `${from === 'yo' ? 'Yo' : 'Tú'} · ${formatDate(date)}`
}
