import { formatNumber } from '../../format/formatNumber.js'
import { groupDaysByMonth } from '../groupDaysByMonth.js'

export function everyDaySlide({ stats, config }) {
  const quiet = stats.days_elapsed - stats.totals.active_days
  return {
    id: 'every-day',
    chapter: 1,
    cue: 'cascade',
    theme: 'plum',
    kicker: 'Día por día',
    headline: `${formatNumber(stats.totals.active_days)} de ${formatNumber(stats.days_elapsed)} días hablándonos.`,
    sub: `Cada cuadrito es un día.${quiet > 0 ? ' Los vacíos: era porque estábamos juntos.' : ''}`,
    visual: {
      type: 'heatmap',
      months: groupDaysByMonth(stats.daily),
      max: Math.max(...stats.daily.counts),
      notes: config.day_notes ?? {},
      streak: `🔥 Racha de ${formatNumber(stats.totals.longest_streak.days)} días seguidos, como en Duolingo`,
      prompt: 'Toca un día para ver cuánto nos escribimos',
      legend: { less: 'Pocos', more: 'Muchos', together: 'Juntos', togetherDay: 'Estábamos juntos' },
    },
  }
}
