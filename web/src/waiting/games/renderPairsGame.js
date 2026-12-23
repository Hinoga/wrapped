import { h } from '../../render/h.js'
import { dealPairs } from './dealPairs.js'

export function renderPairsGame({ pairs, intro }, { sound, haptics, random }) {
  const wrap = h('div', 'game pairs')
  const status = h('p', 'game-status', intro)
  const board = h('div', 'pairs-board')
  const caption = h('p', 'game-caption')
  let open = []
  let matched = 0
  let tries = 0
  let locked = false
  const flipBack = (cards) => {
    cards.forEach((card) => card.classList.remove('up'))
    locked = false
  }
  dealPairs(pairs, random).forEach((card) => {
    const tile = h('button', 'pair-card')
    tile.type = 'button'
    tile.setAttribute('aria-label', 'Carta')
    tile.append(h('span', 'pair-face', card.emoji))
    tile.addEventListener('click', (event) => {
      event.stopPropagation()
      sound.unlock()
      if (locked || tile.classList.contains('up')) return
      tile.classList.add('up')
      sound.play('flip')
      haptics.pulse(6)
      open = [...open, { tile, card }]
      if (open.length < 2) return
      tries += 1
      const [first, second] = open
      open = []
      if (first.card.pairId === second.card.pairId) {
        matched += 1
        first.tile.classList.add('matched')
        second.tile.classList.add('matched')
        caption.textContent = `${first.card.emoji} ${first.card.label}`
        sound.play('sparkle')
        haptics.pulse([12, 40, 12])
        status.textContent = matched === pairs.length ? `¡Las encontraste todas en ${tries} intentos!` : `${matched} de ${pairs.length} parejas`
        return
      }
      locked = true
      setTimeout(() => flipBack([first.tile, second.tile]), 750)
    })
    board.append(tile)
  })
  wrap.append(status, board, caption)
  return wrap
}
