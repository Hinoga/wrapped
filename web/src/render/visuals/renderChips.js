import { h } from '../h.js'

export function renderChips({ words }) {
  const max = Math.max(...words.map((word) => word.count))
  const wrap = h('div', 'chips')
  words.forEach((word, index) => {
    const chip = h('span', 'chip', word.word)
    chip.style.setProperty('--i', String(index))
    chip.style.setProperty('--s', (0.95 + Math.sqrt(word.count / max) * 1.15).toFixed(2))
    wrap.append(chip)
  })
  return wrap
}
