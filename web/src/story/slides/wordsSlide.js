import { formatNumber } from '../../format/formatNumber.js'
import { atLeast } from '../atLeast.js'

export function wordsSlide({ stats, config }) {
  const words = stats.words.filter((entry) => config.words_show.includes(entry.word))
  const terms = (stats.terms ?? []).filter((entry) => entry.count > 0).map((entry) => ({ word: entry.label, count: entry.count }))
  const shown = [...words, ...terms].sort((a, b) => b.count - a.count)
  const top = shown[0]
  if (!top) return null
  return {
    id: 'words',
    chapter: 1,
    cue: 'chips',
    theme: 'wine',
    kicker: 'Lo que más dijimos',
    headline: 'Las palabras que más nos decimos.',
    sub: `«${top.word}»: más de ${formatNumber(atLeast(top.count))} veces, casi ${formatNumber(top.count / stats.days_elapsed)} al día. Las demás, más grandes o más chiquitas según cuánto las usamos, solas o juntas.`,
    visual: { type: 'chips', words: shown, tapHint: 'Muévelas con el dedo, lánzalas, juega con ellas' },
  }
}
