import { formatNumber } from '../../format/formatNumber.js'
import { hourPhrase } from '../../format/hourPhrase.js'
import { guessOptions } from './guessOptions.js'

export function hourSlide({ stats }) {
  const peak = stats.per_hour.indexOf(Math.max(...stats.per_hour))
  const share = Math.round((stats.per_hour[peak] / stats.totals.messages) * 100)
  return {
    id: 'hour',
    chapter: 1,
    cue: 'tick',
    theme: 'plum',
    kicker: '¿Y a qué hora?',
    headline: `Las ${hourPhrase(peak)}.`,
    sub: `El ${share}% de todo el año cabe ahí: ${formatNumber(stats.per_hour[peak])} mensajes en esa hora. Es cuando el día termina y nos lo contamos todo.`,
    visual: {
      type: 'guess',
      question: '¿A qué hora nos escribimos más?',
      hours: stats.per_hour,
      peak,
      tapHint: 'Cada rayita es una hora. Toca la rueda para ver cuántos mensajes.',
      countLabel: 'mensajes',
      options: guessOptions(peak).map((hour) => ({ hour, label: hourPhrase(hour) })),
    },
  }
}
