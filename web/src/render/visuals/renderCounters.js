import { h } from '../h.js'

export function renderCounters({ rows, max, emojis }) {
  const wrap = h('div', 'counters')
  rows.forEach((row, index) => {
    const line = h('div', 'counter-row')
    line.style.setProperty('--i', String(index))
    line.style.setProperty('--w', `${Math.round((row.value / max) * 100)}%`)
    const value = h('strong', '', '0')
    value.dataset.count = String(row.value)
    line.append(h('span', '', row.label), value)
    wrap.append(line)
  })
  emojis.forEach((emoji, index) => {
    const drop = h('span', 'rain', emoji)
    drop.style.setProperty('--x', `${(index * 37 + 8) % 92}%`)
    drop.style.setProperty('--d', `${(index % 5) * 0.9}s`)
    drop.setAttribute('aria-hidden', 'true')
    wrap.append(drop)
  })
  return wrap
}
