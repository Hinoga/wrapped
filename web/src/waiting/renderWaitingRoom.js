import { h } from '../render/h.js'
import { renderGame } from './games/renderGame.js'
import { formatHour } from './formatHour.js'
import { SCENE_START_HOURS } from './sceneStartHours.js'

export function renderWaitingRoom({ scenes, startsOn, context }) {
  const element = h('section', 'room')
  const chips = h('div', 'room-chips')
  const panel = h('div', 'room-panel')
  const before = h('p', 'room-before', startsOn)
  chips.hidden = true
  panel.hidden = true
  element.append(before, chips, panel)
  let unlocked = 0
  let selected = -1

  const select = (index) => {
    selected = index
    chips.querySelectorAll('.room-chip').forEach((chip, position) => {
      chip.classList.toggle('active', position === index)
      if (position === index) chip.classList.remove('fresh')
    })
    const scene = scenes[index]
    const title = h('h2', 'room-title', scene.title)
    const kicker = h('p', 'room-kicker', scene.kicker)
    const clue = h('p', 'room-clue', scene.clue)
    panel.replaceChildren(kicker, title, renderGame(scene.game, context), clue)
    panel.hidden = false
  }

  scenes.forEach((scene, index) => {
    const chip = h('button', 'room-chip locked')
    chip.type = 'button'
    chip.append(h('span', 'chip-icon', '🔒'), h('span', 'chip-hour', formatHour(SCENE_START_HOURS[index])))
    chip.addEventListener('click', (event) => {
      event.stopPropagation()
      if (index < unlocked && index !== selected) select(index)
    })
    chips.append(chip)
  })

  return {
    element,
    showScenes(count) {
      if (count === unlocked) return
      if (selected >= count) {
        selected = -1
        panel.hidden = true
      }
      const grew = count > unlocked
      unlocked = count
      before.hidden = count > 0
      chips.hidden = count === 0
      chips.querySelectorAll('.room-chip').forEach((chip, index) => {
        const open = index < count
        chip.classList.toggle('locked', !open)
        chip.querySelector('.chip-icon').textContent = open ? scenes[index].icon : '🔒'
        if (open && grew && index === count - 1 && selected !== -1) chip.classList.add('fresh')
      })
      if (count > 0 && selected === -1) select(count - 1)
    },
  }
}
