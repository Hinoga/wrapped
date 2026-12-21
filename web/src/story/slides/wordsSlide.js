import { formatNumber } from '../../format/formatNumber.js'
import { atLeast } from '../atLeast.js'

export function wordsSlide({ stats, config }) {
  const shown = stats.words.filter((entry) => config.words_show.includes(entry.word))
  const top = shown[0]
  if (!top) return null
  return {
    id: 'words',
    chapter: 1,
    cue: 'chips',
    theme: 'wine',
    kicker: 'Lo que más dijimos',
    headline: 'La palabra que más escribimos este año.',
    sub: `«${top.word}»: más de ${formatNumber(atLeast(top.count))} veces, casi ${formatNumber(top.count / stats.days_elapsed)} al día. Las demás, en grande o en chiquito, según cuánto las usamos.`,
    visual: { type: 'chips', words: shown.slice(0, 14) },
  }
}
