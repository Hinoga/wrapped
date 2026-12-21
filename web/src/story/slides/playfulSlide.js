import { formatNumber } from '../../format/formatNumber.js'
import { atLeast } from '../atLeast.js'
import { voiceLabel } from '../voiceLabel.js'

export function playfulSlide({ stats, config }) {
  const playful = config.playful
  if (!playful || !playful.lines.length) return null
  const pills = stats.emojis
    .filter((entry) => playful.emojis.includes(entry.emoji))
    .map((entry) => ({ emoji: entry.emoji, label: `más de ${formatNumber(atLeast(entry.count))}` }))
  return {
    id: 'playful',
    chapter: 1,
    cue: 'wink',
    theme: 'wine',
    kicker: 'Y como no todo es dulce…',
    headline: playful.headline,
    sub: 'También hay lo travieso. Y algunas cosas se dicen mejor con un emoji.',
    note: 'Ahora, los momentos que no caben en un chat.',
    visual: {
      type: 'lines',
      pills,
      lines: playful.lines.map((line) => ({ text: line.text, from: line.from, label: voiceLabel(line.from, line.date, config.names) })),
    },
  }
}
