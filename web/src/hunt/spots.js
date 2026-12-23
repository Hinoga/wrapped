import { h } from '../render/h.js'

const HOLD_MS = 1100

export function mountTapSpot(node, item, collect) {
  const spot = h('button', `hunt-spot tier-${item.tier}`, item.emoji)
  spot.type = 'button'
  spot.setAttribute('aria-label', 'Algo escondido')
  Object.assign(spot.style, item.spot.at)
  spot.addEventListener('click', (event) => {
    event.stopPropagation()
    collect(spot)
    spot.classList.add('taken')
    setTimeout(() => spot.remove(), 300)
  })
  node.append(spot)
}

export function mountHoldSpot(node, item, collect) {
  const target = node.querySelector(item.spot.selector)
  if (!target) return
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

export function mountCellSpot(node, item, collect) {
  const cell = node.querySelector(`.cell[data-date="${item.spot.date}"]`)
  if (!cell) return
  cell.addEventListener('click', () => collect(cell), { once: true })
}
