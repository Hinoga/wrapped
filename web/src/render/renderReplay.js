import { h } from './h.js'

export function renderReplay(onReplay) {
  const button = h('button', 'replay', 'Volver a verlo')
  button.type = 'button'
  button.addEventListener('click', (event) => {
    event.stopPropagation()
    onReplay()
  })
  return button
}
