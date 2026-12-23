import { h } from '../render/h.js'
import { formatDate } from '../format/formatDate.js'

const HOLD_MS = 1100

export function mountTapSpot(node, item, { collect, isFound }) {
  if (isFound()) return
  const spot = h('button', `hunt-spot tier-${item.tier}`, item.emoji)
  spot.type = 'button'
  spot.setAttribute('aria-label', 'Una carita escondida')
  Object.assign(spot.style, item.spot.at)
  spot.addEventListener('click', (event) => {
    event.stopPropagation()
    collect(spot)
    spot.classList.add('taken')
    setTimeout(() => spot.remove(), 300)
  })
  node.append(spot)
}

export function mountHoldSpot(node, item, { collect, isFound }) {
  const target = node.querySelector(item.spot.selector)
  if (!target || isFound()) return
  let timer = 0
  const cancel = () => {
    clearTimeout(timer)
    target.classList.remove('holding')
  }
  target.addEventListener('pointerdown', () => {
    cancel()
    target.classList.add('holding')
    timer = setTimeout(() => {
      target.classList.remove('holding')
      const swallow = (event) => event.stopPropagation()
      target.addEventListener('click', swallow, { once: true, capture: true })
      setTimeout(() => target.removeEventListener('click', swallow, { capture: true }), 700)
      collect(target)
    }, HOLD_MS)
  })
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) target.addEventListener(type, cancel)
  target.addEventListener('contextmenu', (event) => event.preventDefault())
}

export function mountCellSpot(node, item, { collect, isFound }) {
  const grid = node.querySelector('.heatmap')
  const readout = node.querySelector('.readout')
  if (!grid || !readout) return
  grid.addEventListener('click', (event) => {
    const cell = event.target.closest('.cell[data-date]')
    if (!cell || cell.dataset.date !== item.spot.date) return
    const emoji = h('button', isFound() ? 'hunt-inline on' : 'hunt-inline', item.emoji)
    emoji.type = 'button'
    emoji.setAttribute('aria-label', 'Una carita escondida')
    emoji.addEventListener('click', (click) => {
      click.stopPropagation()
      if (isFound()) return
      emoji.classList.add('on')
      collect(emoji)
    })
    readout.replaceChildren(h('strong', '', formatDate(item.spot.date)), h('em', 'readout-note', item.spot.message), emoji)
  })
}
