import { MONTH_NAMES } from '../../format/monthNames.js'
import { capitalise } from '../../format/capitalise.js'
import { formatNumber } from '../../format/formatNumber.js'
import { recentGrowth } from '../recentGrowth.js'

export function monthsSlide({ stats, config }) {
  const rates = stats.per_month.map((month) => month.messages / month.days)
  const peak = rates.indexOf(Math.max(...rates))
  const peakMonth = stats.per_month[peak]
  const growth = recentGrowth(stats.per_month)
  const growthText = growth > 0 ? ' Y desde septiembre, cada vez más.' : ''
  const notes = config.month_notes ?? {}
  const peakNote = notes[peakMonth.month] ?? 'Ese mes no paramos de contarnos todo.'
  const monthName = (month) => capitalise(MONTH_NAMES[Number(month.month.slice(5)) - 1])
  return {
    id: 'months',
    chapter: 1,
    cue: 'rise',
    theme: 'amber',
    kicker: 'Ahora, mes a mes',
    headline: `${monthName(peakMonth)} fue nuestro mes.`,
    sub: `${peakNote}${growthText}`,
    visual: {
      type: 'bars',
      peakLabel: formatNumber(peakMonth.messages),
      tapHint: 'Toca cada barra para ver cuántos mensajes nos escribimos ese mes y cuántos por día.',
      bars: stats.per_month.map((month, index) => ({
        label: MONTH_NAMES[Number(month.month.slice(5)) - 1][0].toUpperCase(),
        full: monthName(month),
        messages: month.messages,
        perDay: Math.round(rates[index]),
        value: rates[index],
        peak: index === peak,
      })),
      readout: (bar) => `${formatNumber(bar.messages)} mensajes · ${formatNumber(bar.perDay)} al día`,
    },
  }
}
