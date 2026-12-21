import { STOPWORDS_ES } from './stopwordsEs.js'
import { normaliseWord } from './normaliseWord.js'
import { findNameLikeWords } from './findNameLikeWords.js'
import { foldAccents } from './foldAccents.js'

const URL = /https?:\/\/\S+|www\.\S+/gi
const WORD = /\p{L}+/gu
const LAUGHTER = /^(?:[jh][aeiou]){2,}j?$/

export function extractWords(texts, { hidden = new Set(), keep = new Set(), limit = 150 } = {}) {
  const cleaned = texts.map((text) => text.replace(URL, ' '))
  const names = findNameLikeWords(cleaned)
  const counts = new Map()
  const spellings = new Map()
  for (const text of cleaned) {
    for (const [token] of text.matchAll(WORD)) {
      const word = normaliseWord(token)
      if (word.length < 3 || STOPWORDS_ES.has(foldAccents(word)) || LAUGHTER.test(word)) continue
      if (!keep.has(word) && (names.has(token.toLowerCase()) || hidden.has(foldAccents(word)))) continue
      const key = foldAccents(word)
      counts.set(key, (counts.get(key) ?? 0) + 1)
      const variants = spellings.get(key) ?? new Map()
      variants.set(word, (variants.get(word) ?? 0) + 1)
      spellings.set(key, variants)
    }
  }
  return [...counts]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([key, count]) => ({ word: [...spellings.get(key)].sort((a, b) => b[1] - a[1] || b[0].localeCompare(a[0]))[0][0], count }))
}
