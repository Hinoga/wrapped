import { formatNumber } from '../../format/formatNumber.js'

export function numberSlide({ stats }) {
  const perDay = Math.round(stats.totals.messages / stats.days_elapsed)
  return {
    id: 'number',
    chapter: 1,
    cue: 'count',
    theme: 'coral',
    kicker: 'Y desde ese mensaje…',
    headline: 'mensajes.',
    lines: [
      `Cerca de ${formatNumber(perDay)} cada día, durante ${formatNumber(stats.days_elapsed)} días.`,
      'Así nos hablamos cuando no estamos juntitos.',
      'Cada uno es un “cómo vas” o un “te pienso”.',
    ],
    visual: { type: 'counter', value: stats.totals.messages },
  }
}
