const WORD = /\p{L}+/gu
const SENTENCE_END = /[.!?¡¿\n]/

export function findNameLikeWords(texts, { minimum = 3, share = 0.6 } = {}) {
  const totals = new Map()
  const capitalised = new Map()
  for (const text of texts) {
    for (const match of text.matchAll(WORD)) {
      const word = match[0]
      const lower = word.toLowerCase()
      totals.set(lower, (totals.get(lower) ?? 0) + 1)
      const before = text.slice(0, match.index).trimEnd()
      const startsSentence = before === '' || SENTENCE_END.test(before.at(-1))
      const isCapital = word[0] !== word[0].toLowerCase() && word.slice(1) === word.slice(1).toLowerCase()
      if (isCapital && !startsSentence) capitalised.set(lower, (capitalised.get(lower) ?? 0) + 1)
    }
  }
  const names = new Set()
  for (const [word, count] of capitalised) {
    if (count >= minimum && count / totals.get(word) >= share) names.add(word)
  }
  return names
}
