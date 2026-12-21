import { h } from '../h.js'

export function renderLines({ lines, pills = [] }) {
  const wrap = h('div', 'lines')
  if (pills.length) {
    const row = h('div', 'pills')
    for (const pill of pills) row.append(h('span', 'pill', `${pill.emoji} ${pill.label}`))
    wrap.append(row)
  }
  lines.forEach((line, index) => {
    const item = h('p', line.from === 'yo' ? 'line mine' : 'line yours')
    item.style.setProperty('--i', String(index))
    item.append(h('span', '', line.text), h('em', '', line.label))
    wrap.append(item)
  })
  return wrap
}
