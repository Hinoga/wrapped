import { formatNumber } from '../../format/formatNumber.js'
import { groupDaysByMonth } from '../groupDaysByMonth.js'

export function everyDaySlide({ stats, config }) {
  return {
    id: 'every-day',
    chapter: 1,
    cue: 'cascade',
    theme: 'plum',
    kicker: 'Día por día',
    headline: `${formatNumber(stats.totals.active_days)} de ${formatNumber(stats.days_elapsed)} días hablándonos.`,
    sub: 'Cada cuadrito es un día del año.',
    visual: {
      type: 'heatmap',
      months: groupDaysByMonth(stats.daily),
      max: Math.max(...stats.daily.counts),
      notes: config.day_notes ?? {},
      streak: `🔥 Racha de ${formatNumber(stats.totals.longest_streak.days)} días seguidos, como en Duolingo`,
      prompt: 'Toca o desliza el dedo sobre los días para ver cuánto nos escribimos',
      legend: { none: 'Sin mensajes', less: 'Pocos', more: 'Muchos', noneDay: 'Casi sin celular 🤍' },
    },
  }
}
