import { h } from '../render/h.js'

export function flipTiles(node, { sound, haptics }) {
  const tiles = [...node.querySelectorAll('img.tile')]
  const hint = node.querySelector('.hint')
  let flipped = 0
  const label = () => {
    if (hint) hint.textContent = flipped === tiles.length ? 'Todo el año, en estas fotos 🤍' : `Voltea cada cuadro · ${flipped}/${tiles.length}`
  }
  tiles.forEach((image) => {
    const card = h('button', 'tile-card')
    card.type = 'button'
    card.setAttribute('aria-label', 'Voltear foto')
    card.style.setProperty('--i', image.style.getPropertyValue('--i'))
    card.style.setProperty('--r', image.style.getPropertyValue('--r'))
    const inner = h('span', 'tile-inner')
    inner.append(h('span', 'tile-face', '💗'), image)
    image.className = 'tile-photo'
    card.append(inner)
    card.addEventListener('click', (event) => {
      event.stopPropagation()
      sound.unlock()
      if (card.classList.contains('up')) return
      card.classList.add('up')
      flipped += 1
      sound.play('flip')
      haptics.pulse(6)
      label()
      if (flipped === tiles.length) sound.play('sparkle')
    })
    node.querySelector('.mosaic').append(card)
  })
  label()
}
