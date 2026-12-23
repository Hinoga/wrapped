import { buildSlides } from './buildSlides.js'
import { createNavigation, navigate } from './navigation.js'
import { themeColor } from './themeColor.js'
import { renderSlide } from '../render/renderSlide.js'
import { runCounters } from '../render/runCounters.js'
import { createProgress } from '../render/createProgress.js'
import { renderMuteButton } from '../render/renderMuteButton.js'
import { renderReplay } from '../render/renderReplay.js'
import { h } from '../render/h.js'
import { createSoundEngine } from '../audio/createSoundEngine.js'
import { createHaptics } from '../haptics/createHaptics.js'
import { createSafeStorage } from '../storage/createSafeStorage.js'
import { createHuntStore } from '../hunt/createHuntStore.js'
import { renderHuntTray } from '../hunt/renderHuntTray.js'
import { mountHunt } from '../hunt/mountHunt.js'
import { mountInteraction } from '../interact/mountInteraction.js'

const LEAVE_MS = 340

export function startStory(root, payload) {
  const slides = buildSlides(payload)
  const sound = createSoundEngine()
  const haptics = createHaptics()
  const hunt = payload.config.hunt
  const store = createHuntStore(createSafeStorage())
  const tray = hunt ? renderHuntTray({ hunt, store, sound, haptics }) : null
  const progress = createProgress(slides)
  const stage = h('div', 'stage')
  const count = h('span', 'slide-count')
  const themeMeta = document.querySelector('meta[name="theme-color"]')
  let state = createNavigation(slides.length)

  const show = (direction) => {
    const slide = slides[state.index]
    const incoming = renderSlide(slide)
    incoming.classList.add(`enter-${direction}`)
    stage.querySelectorAll('.leaving').forEach((node) => node.remove())
    const outgoing = stage.querySelector('.slide')
    if (outgoing) {
      outgoing.classList.add('leaving', `leave-${direction}`)
      setTimeout(() => outgoing.remove(), LEAVE_MS)
    }
    if (state.index === slides.length - 1) incoming.append(renderReplay(restart))
    stage.append(incoming)
    progress.update(state.index)
    count.textContent = `${state.index + 1}/${slides.length}`
    themeMeta.setAttribute('content', themeColor(slide.theme))
    root.dataset.theme = slide.theme
    runCounters(incoming)
    mountInteraction(incoming, slide, { sound, haptics })
    if (hunt) mountHunt(incoming, slide, { items: hunt.items, store, collect: tray.collect })
    sound.play(slide.cue)
    if (slide.cue === 'finale') haptics.pulse([30, 80, 30, 400, 30, 80, 30])
    else if (slide.cue === 'bell') haptics.pulse([20, 60, 20])
  }

  function restart() {
    state = createNavigation(slides.length)
    show('back')
  }

  const go = (action) => {
    const next = navigate(state, action, performance.now())
    if (next === state) return
    state = next
    haptics.pulse(8)
    show(action)
  }

  stage.addEventListener('click', (event) => {
    sound.unlock()
    go(event.clientX < window.innerWidth * 0.3 ? 'back' : 'next')
  })
  window.addEventListener('keydown', (event) => {
    sound.unlock()
    if (event.key === 'ArrowRight' || event.key === ' ') go('next')
    if (event.key === 'ArrowLeft') go('back')
  })
  root.replaceChildren(progress.element, count, renderMuteButton(sound), stage, ...(tray ? [tray.element] : []))
  tray?.refresh()
  show('fade')
}
