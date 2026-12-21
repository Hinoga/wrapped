import { h } from '../h.js'
import { intensityLevel } from '../../story/intensityLevel.js'
import { formatNumber } from '../../format/formatNumber.js'
import { formatDate } from '../../format/formatDate.js'
import { MONTH_NAMES } from '../../format/monthNames.js'

const LEGEND_LEVELS = [1, 2, 3, 4]
const SECOND_HALF_START = '07'

function weekdayOffset(date) {
  return (new Date(`${date}T00:00:00Z`).getUTCDay() + 6) % 7
}

function renderHalf(cells, max, notes, offset) {
  const half = h('div', 'half')
  const labels = h('div', 'half-labels')
  const grid = h('div', 'cells')
  const columns = Math.ceil((offset + cells.length) / 7)
  grid.style.setProperty('--cols', String(columns))
  labels.style.setProperty('--cols', String(columns))
  for (let index = 0; index < offset; index += 1) grid.append(h('i', 'cell blank'))
  let lastMonth = ''
  cells.forEach((cell, index) => {
    const month = cell.date.slice(0, 7)
    if (month !== lastMonth) {
      lastMonth = month
      const label = h('span', 'month-label', MONTH_NAMES[Number(month.slice(5)) - 1].slice(0, 3))
      label.style.gridColumn = String(Math.floor((offset + index) / 7) + 1)
      labels.append(label)
    }
    const classes = ['cell', cell.count === 0 ? 'zero' : `l${intensityLevel(cell.count, max)}`]
    if (Object.hasOwn(notes, cell.date)) classes.push('noted')
    const node = h('i', classes.join(' '))
    node.style.setProperty('--i', String(Math.floor((offset + index) / 7)))
    node.dataset.date = cell.date
    node.dataset.messages = String(cell.count)
    grid.append(node)
  })
  half.append(labels, grid)
  return half
}

export function renderHeatmap({ months, max, notes, legend, prompt, streak }) {
  const wrap = h('div', 'heatmap-wrap')
  const all = months.flatMap((month) => month.cells)
  const split = all.findIndex((cell) => cell.date.slice(5, 7) === SECOND_HALF_START)
  const first = all.slice(0, split)
  const second = all.slice(split)
  const grid = h('div', 'heatmap')
  grid.append(renderHalf(first, max, notes, weekdayOffset(first[0].date)), renderHalf(second, max, notes, weekdayOffset(second[0].date)))
  const key = h('div', 'legend')
  const none = h('div', 'legend-row')
  none.append(h('i', 'swatch zero'), h('span', '', legend.none))
  const scale = h('div', 'legend-row')
  scale.append(h('span', '', legend.less))
  for (const level of LEGEND_LEVELS) scale.append(h('i', `swatch l${level}`))
  scale.append(h('span', '', legend.more))
  key.append(none, scale)
  const readout = h('p', 'readout', prompt)
  readout.setAttribute('aria-live', 'polite')
  let selected = null
  const select = (cell) => {
    if (cell === selected) return
    selected?.classList.remove('selected')
    selected = cell
    cell.classList.add('selected')
    const count = Number(cell.dataset.messages)
    const note = notes[cell.dataset.date]
    const detail = note ?? (count === 0 ? legend.noneDay : `${formatNumber(count)} mensajes`)
    readout.replaceChildren(h('strong', '', formatDate(cell.dataset.date)), h('span', '', detail))
    readout.classList.add('filled')
  }
  grid.addEventListener('click', (event) => {
    const cell = event.target.closest('.cell[data-date]')
    if (!cell) return
    event.stopPropagation()
    select(cell)
  })
  grid.addEventListener('touchmove', (event) => {
    const touch = event.touches[0]
    const cell = document.elementFromPoint(touch.clientX, touch.clientY)?.closest('.cell[data-date]')
    if (cell) select(cell)
  })
  wrap.append(grid, key, h('p', 'streak', streak), readout)
  return wrap
}
