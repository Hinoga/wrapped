import { h } from './h.js'
import { renderScreen } from './renderScreen.js'
import { prefersReducedMotion } from './prefersReducedMotion.js'

const UNITS = [['days', 'días'], ['hours', 'horas'], ['minutes', 'min'], ['seconds', 'seg']]

export function renderCountdown(unlockDate, room) {
  const clock = h('div', 'countdown')
  clock.setAttribute('role', 'timer')
  const values = UNITS.map(([unit, label]) => {
    const value = h('span', 'countdown-value', '00')
    const tile = h('div', 'countdown-tile')
    tile.append(value, h('span', 'countdown-label', label))
    clock.append(tile)
    return [unit, value]
  })
  const teaser = h('p', 'teaser')
  const element = renderScreen('cream', `Todavía no es ${Number(unlockDate.slice(8))}.`, 'Tu regalo se abre en:', [clock, teaser, ...(room ? [room.element] : [])])
  element.classList.add('scroll')

  const swap = (node, text, duration) => {
    if (node.textContent === text) return
    node.textContent = text
    if (!prefersReducedMotion()) node.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration, easing: 'ease-out' })
  }

  return {
    element,
    showTime: (time) => values.forEach(([unit, value]) => swap(value, String(time[unit]).padStart(2, '0'), 260)),
    showTeaser: (text) => swap(teaser, text, 700),
    showScenes: (count) => room?.showScenes(count),
  }
}
