import { formatNumber } from '../../format/formatNumber.js'
import { atLeast } from '../atLeast.js'

export function phrasesSlide({ stats, config }) {
  const { phrases } = stats
  const emojis = stats.emojis.filter((entry) => config.emojis_show.includes(entry.emoji)).map((entry) => entry.emoji)
  const rows = [
    { label: 'Jajaja', value: atLeast(phrases.jajaja) },
    { label: 'Mi amor', value: atLeast(phrases.mi_amor) },
    { label: 'Te amo', value: atLeast(phrases.te_amo) },
    { label: 'Buenos días', value: atLeast(phrases.buenos_dias) },
    { label: 'Gracias', value: atLeast(phrases.gracias) },
    { label: 'Ya llegué', value: atLeast(phrases.ya_llegue) },
  ].filter((row) => row.value > 0)
  return {
    id: 'phrases',
    chapter: 1,
    cue: 'laugh',
    theme: 'coral',
    kicker: 'Y entre tantas palabras…',
    headline: 'Lo que más nos decimos.',
    sub: `Nos reímos, nos llamamos «mi amor» y todavía nos sobró un «te extraño»: más de ${formatNumber(atLeast(phrases.te_extraño))} veces.`,
    visual: { type: 'counters', rows, max: Math.max(...rows.map((row) => row.value)), emojis },
  }
}
