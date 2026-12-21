import { STOPWORDS_ES } from './stopwordsEs.js'
import { normaliseWord } from './normaliseWord.js'
import { findNameLikeWords } from './findNameLikeWords.js'
import { foldAccents } from './foldAccents.js'

const URL = /https?:\/\/\S+|www\.\S+/gi
const WORD = /\p{L}+/gu
const LAUGHTER = /^(?:[jh][aeiou]){2,}j?$/

export function extractWords(texts, { hidden = new Set(), keep = new Set(), limit = 80 } = {}) {
  const cleaned = texts.map((text) => text.replace(URL, ' '))
  const names = findNameLikeWords(cleaned)
  const counts = new Map()
  for (const text of cleaned) {
    for (const [token] of text.matchAll(WORD)) {
      const word = normaliseWord(token)
      if (word.length < 3 || STOPWORDS_ES.has(foldAccents(word)) || LAUGHTER.test(word)) continue
      if (!keep.has(word) && (names.has(token.toLowerCase()) || hidden.has(foldAccents(word)))) continue
      counts.set(word, (counts.get(word) ?? 0) + 1)
    }
  }
  return [...counts]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word, count]) => ({ word, count }))
}
