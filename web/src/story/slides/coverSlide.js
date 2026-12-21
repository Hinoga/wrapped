import { formatShortDate } from '../../format/formatShortDate.js'

export function coverSlide({ stats, config }) {
  return {
    id: 'cover',
    chapter: 0,
    cue: 'pad',
    theme: 'plum',
    kicker: 'Wrapped',
    headline: config.nickname ? `Nuestro ${stats.year}, ${config.nickname}.` : `Nuestro ${stats.year}.`,
    sub: 'Todo lo que nos escribimos, en un solo lugar.',
    note: `${formatShortDate(stats.daily.start)} – ${formatShortDate(stats.data_through)}`,
    hint: 'Toca para empezar',
    visual: { type: 'glow', hearts: true },
  }
}
