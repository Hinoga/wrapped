import { h } from '../render/h.js'
import { huntProgress } from './huntProgress.js'

export function renderHuntTray({ hunt, store, sound, haptics }) {
  const element = h('div', 'hunt')
  const tray = h('button', 'hunt-tray')
  tray.type = 'button'
  const panel = h('div', 'hunt-panel')
  panel.hidden = true
  element.append(tray, panel)

  const refresh = () => {
    const progress = huntProgress(hunt.items, store.found())
    tray.replaceChildren(...hunt.items.map((item, index) => {
      const slot = h('span', progress.found.includes(item) ? 'slot on' : 'slot', item.emoji)
      slot.style.setProperty('--n', String(index))
      return slot
    }), h('span', 'slot-mark', progress.complete ? '♥' : '?'))
    tray.setAttribute('aria-label', `Caritas: ${progress.found.length} de ${hunt.items.length}`)
    return progress
  }

  const close = () => {
    panel.hidden = true
  }

  const open = () => {
    const progress = refresh()
    const rows = hunt.items.map((item) => {
      const found = progress.found.includes(item)
      const row = h('li', found ? 'hunt-row found' : 'hunt-row')
      const text = progress.complete ? item.line : found ? hunt.found_label : item.hint
      row.append(h('span', found ? 'hunt-emoji on' : 'hunt-emoji', item.emoji), h('span', 'hunt-text', text))
      return row
    })
    const card = h('div', 'hunt-card')
    card.addEventListener('click', (event) => event.stopPropagation())
    const closeButton = h('button', 'hunt-close', 'Seguir')
    closeButton.type = 'button'
    closeButton.addEventListener('click', close)
    card.append(h('h2', 'hunt-title', progress.complete ? hunt.prize_title : hunt.title), h('ul', 'hunt-list', ''), closeButton)
    card.querySelector('.hunt-list').append(...rows)
    if (progress.complete) card.insertBefore(h('p', 'hunt-prize', hunt.prize_signature), closeButton)
    else card.insertBefore(h('p', 'hunt-intro', hunt.intro), card.querySelector('.hunt-list'))
    panel.replaceChildren(card)
    panel.hidden = false
  }

  tray.addEventListener('click', (event) => {
    event.stopPropagation()
    open()
  })
  panel.addEventListener('click', (event) => {
    event.stopPropagation()
    close()
  })

  return {
    element,
    refresh,
    collect(id, source) {
      const item = hunt.items.find((entry) => entry.id === id)
      if (!item || !store.mark(id)) return
      sound.unlock()
      sound.play('sparkle')
      haptics.pulse([12, 40, 12])
      const from = source.getBoundingClientRect()
      const flying = h('span', 'hunt-fly', item.emoji)
      flying.style.left = `${from.left + from.width / 2}px`
      flying.style.top = `${from.top + from.height / 2}px`
      element.append(flying)
      refresh()
      const target = tray.getBoundingClientRect()
      const dx = target.left + target.width / 2 - (from.left + from.width / 2)
      const dy = target.top + target.height / 2 - (from.top + from.height / 2)
      const animation = flying.animate(
        [{ transform: 'translate(-50%, -50%) scale(1)', filter: 'grayscale(1)' }, { transform: 'translate(-50%, -50%) scale(2.4)', filter: 'grayscale(0)', offset: 0.35 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.6)`, filter: 'grayscale(0)' }],
        { duration: 900, easing: 'cubic-bezier(.3, .7, .3, 1)' },
      )
      animation.finished.then(() => {
        flying.remove()
        tray.classList.add('bump')
        setTimeout(() => tray.classList.remove('bump'), 500)
        if (huntProgress(hunt.items, store.found()).complete) setTimeout(open, 500)
      })
    },
  }
}
