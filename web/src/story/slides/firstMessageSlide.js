import { formatDate } from '../../format/formatDate.js'

export function firstMessageSlide({ stats, config }) {
  const { contact, messages } = config.first_message
  return {
    id: 'first',
    chapter: 0,
    cue: 'pop',
    theme: 'wine',
    kicker: 'Todo empezó así',
    headline: 'El primer mensaje del año.',
    sub: 'Apenas empezó el año y ya te estaba escribiendo.',
    visual: { type: 'chat', contact, status: formatDate(stats.first_message.date), messages },
  }
}
