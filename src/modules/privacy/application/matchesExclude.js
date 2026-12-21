import { foldAccents } from '../../stats/application/foldAccents.js'

function canonical(text) {
  return foldAccents(text.normalize('NFC')).toLowerCase()
}

export function matchesExclude(exclude, { text = '', date = '' }) {
  const haystack = canonical(text)
  return exclude.some((entry) => (/^\d{4}-\d{2}-\d{2}$/.test(entry) ? entry === date : haystack.includes(canonical(entry))))
}
