import { h } from '../render/h.js'
import { prefersReducedMotion } from '../render/prefersReducedMotion.js'
import { createSoundEngine } from '../audio/createSoundEngine.js'
import { makeBurst } from './makeBurst.js'
import { stepParticles } from './stepParticles.js'
import { drawParticles } from './drawParticles.js'
import { EFFECTS } from './effects/index.js'
import { WISHES } from './WISHES.js'

const EFFECT_MS = 5200

export function renderNewYear(year) {
  const section = h('section', 'slide screen newyear theme-night')
  const canvas = h('canvas', 'sky')
  const inner = h('div', 'slide-inner')
  const wish = h('p', 'sub wish', WISHES[0])
  inner.append(h('h1', 'headline', `¡Feliz ${year}!`), wish, h('p', 'note', 'Gracias por abrir este regalo. Ya está completo.'), h('p', 'hint tap-hint', 'Toca el cielo'))
  section.append(canvas, inner)
  const sound = createSoundEngine()
  const reduced = prefersReducedMotion()
  let particles = []
  let last = 0
  let effect = 0
  let nextAt = 0

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = canvas.clientWidth * ratio
    canvas.height = canvas.clientHeight * ratio
    canvas.getContext('2d').setTransform(ratio, 0, 0, ratio, 0, 0)
  }

  const frame = (time) => {
    if (!section.isConnected) return
    const context = canvas.getContext('2d')
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (canvas.width !== Math.round(width * Math.min(window.devicePixelRatio || 1, 2))) resize()
    const dt = Math.min(0.05, (time - last) / 1000 || 0)
    last = time
    if (!reduced && time >= nextAt) {
      particles = [...particles, ...EFFECTS[effect % EFFECTS.length](width, height, Math.random)]
      wish.textContent = WISHES[effect % WISHES.length]
      wish.classList.remove('swap')
      void wish.offsetWidth
      wish.classList.add('swap')
      effect += 1
      nextAt = time + EFFECT_MS
    }
    particles = stepParticles(particles, dt)
    context.clearRect(0, 0, width, height)
    drawParticles(context, particles)
    requestAnimationFrame(frame)
  }

  section.addEventListener('pointerdown', (event) => {
    sound.unlock()
    sound.play('sparkle')
    const box = canvas.getBoundingClientRect()
    particles = [...particles, ...makeBurst(event.clientX - box.left, event.clientY - box.top, Math.random, { count: 50, speed: 200 })]
  })
  section.addEventListener('click', () => sound.unlock())
  requestAnimationFrame(frame)
  return section
}
