import { h } from '../h.js'

export function renderBars({ bars, peakLabel, tapHint, readout: describe }) {
  const max = Math.max(...bars.map((bar) => bar.value))
  const wrap = h('div', 'bars-wrap')
  const columns = h('div', 'bars')
  const readout = h('p', 'readout filled')
  const show = (bar) => readout.replaceChildren(h('strong', '', bar.full), h('span', '', describe(bar)))
  let selected = null
  bars.forEach((bar, index) => {
    const column = h('div', bar.peak ? 'bar peak' : 'bar')
    column.style.setProperty('--i', String(index))
    column.style.setProperty('--h', `${Math.max(6, (bar.value / max) * 100)}%`)
    if (bar.peak) {
      column.append(h('b', 'bar-value', peakLabel))
      selected = column
      show(bar)
    }
    column.append(h('i', 'bar-fill'), h('span', 'bar-label', bar.label))
    column.addEventListener('click', (event) => {
      event.stopPropagation()
      selected?.classList.remove('selected')
      selected = column
      column.classList.add('selected')
      show(bar)
    })
    columns.append(column)
  })
  wrap.append(columns, readout, h('p', 'tap-hint', tapHint))
  return wrap
}
