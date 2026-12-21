import { normaliseWord } from './normaliseWord.js'
import { foldAccents } from './foldAccents.js'

function normalise(text) {
  return (text.match(/\p{L}+/gu) ?? []).map((token) => foldAccents(normaliseWord(token))).join(' ')
}

function occurrences(haystack, needle) {
  let count = 0
  let from = 0
  for (let at = haystack.indexOf(needle, from); at >= 0; at = haystack.indexOf(needle, from)) {
    count += 1
    from = at + needle.length - 1
  }
  return count
}

export function countTerms(texts, terms) {
  const needles = terms.map((term) => ` ${normalise(term.match)} `)
  const counts = needles.map(() => 0)
  for (const text of texts) {
    const haystack = ` ${normalise(text)} `
    needles.forEach((needle, index) => { counts[index] += occurrences(haystack, needle) })
  }
  return terms.map((term, index) => ({ label: term.label, count: counts[index] }))
}
