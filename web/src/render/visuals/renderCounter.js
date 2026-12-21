import { h } from '../h.js'

const BURST = 12

export function renderCounter({ value }) {
  const wrap = h('div', 'counter-wrap')
  const number = h('div', 'big-number', '0')
  number.dataset.count = String(value)
  wrap.append(number)
  for (let index = 0; index < BURST; index += 1) {
    const heart = h('span', 'burst-heart', '♥')
    const angle = (index / BURST) * 2 * Math.PI
    heart.style.setProperty('--dx', `${Math.round(Math.cos(angle) * 130)}px`)
    heart.style.setProperty('--dy', `${Math.round(Math.sin(angle) * 90)}px`)
    heart.setAttribute('aria-hidden', 'true')
    wrap.append(heart)
  }
  return wrap
}
