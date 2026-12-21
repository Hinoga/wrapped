import { h } from '../h.js'

export function renderPick({ cards }) {
  const wrap = h('div', 'pick')
  cards.forEach((card, index) => {
    const node = h('button', 'pick-card')
    node.type = 'button'
    node.style.setProperty('--i', String(index))
    const back = h('span', 'pick-back', '♥')
    const front = h('span', 'pick-front')
    front.append(h('span', 'pick-text', card.text), h('em', '', card.label))
    node.append(back, front)
    node.addEventListener('click', (event) => {
      if (node.classList.contains('open')) return
      event.stopPropagation()
      node.classList.add('open')
      wrap.classList.add('chosen')
    })
    wrap.append(node)
  })
  return wrap
}
