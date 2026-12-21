import { h } from '../h.js'
import { prefersReducedMotion } from '../prefersReducedMotion.js'
import { stepBodies } from '../../story/physics/stepBodies.js'
import { resolveCollisions } from '../../story/physics/resolveCollisions.js'
import { keepInside } from '../../story/physics/keepInside.js'
import { pushBodies } from '../../story/physics/pushBodies.js'
import { wordSizeLevel } from '../../story/wordSizeLevel.js'
import { WORD_SIZES } from '../../story/wordSizes.js'

const FRAME_MS = 16.67
const MAX_SPEED = 7
const TOUCH_RADIUS = 90
const TOUCH_STRENGTH = 0.35
const GRAB_SCALE = 1.12
const SCALE_EASE = 0.18

function pointIn(box, event) {
  const rect = box.getBoundingClientRect()
  return { x: event.clientX - rect.left, y: event.clientY - rect.top }
}

function play(box, chips) {
  const size = { width: box.clientWidth, height: box.clientHeight }
  const bodies = chips.map((chip) => ({
    chip,
    w: chip.offsetWidth,
    h: chip.offsetHeight,
    x: Math.random() * Math.max(1, size.width - chip.offsetWidth),
    y: Math.random() * Math.max(1, size.height - chip.offsetHeight),
    vx: (Math.random() - 0.5) * 0.7,
    vy: (Math.random() - 0.5) * 0.7,
    pinned: false,
    zoom: 1,
  }))
  const draw = () => bodies.forEach((body) => {
    body.zoom += ((body.pinned ? GRAB_SCALE : 1) - body.zoom) * SCALE_EASE
    body.chip.style.transform = `translate(${body.x.toFixed(1)}px, ${body.y.toFixed(1)}px) scale(${body.zoom.toFixed(3)})`
  })
  resolveCollisions(bodies)
  keepInside(bodies, size)
  draw()
  if (prefersReducedMotion()) return
  let grabbed = null
  let last = null
  box.addEventListener('pointerdown', (event) => {
    box.setPointerCapture(event.pointerId)
    const point = pointIn(box, event)
    const hit = bodies.find((body) => event.target === body.chip)
    if (hit) {
      grabbed = { body: hit, dx: point.x - hit.x, dy: point.y - hit.y }
      hit.pinned = true
      hit.vx = 0
      hit.vy = 0
    } else pushBodies(bodies, point, TOUCH_RADIUS, TOUCH_STRENGTH * 2, MAX_SPEED)
    last = { point, time: performance.now() }
  })
  box.addEventListener('pointermove', (event) => {
    if (!last) return
    const point = pointIn(box, event)
    const now = performance.now()
    const frames = Math.max(1, (now - last.time) / FRAME_MS)
    if (grabbed) {
      const { body } = grabbed
      const nextX = Math.min(Math.max(0, point.x - grabbed.dx), size.width - body.w)
      const nextY = Math.min(Math.max(0, point.y - grabbed.dy), size.height - body.h)
      body.vx = (nextX - body.x) / frames
      body.vy = (nextY - body.y) / frames
      body.x = nextX
      body.y = nextY
    } else pushBodies(bodies, point, TOUCH_RADIUS, TOUCH_STRENGTH, MAX_SPEED)
    last = { point, time: now }
  })
  const release = () => {
    if (grabbed) {
      const { body } = grabbed
      body.pinned = false
      const speed = Math.hypot(body.vx, body.vy)
      if (speed > MAX_SPEED) {
        body.vx = (body.vx / speed) * MAX_SPEED
        body.vy = (body.vy / speed) * MAX_SPEED
      }
    }
    grabbed = null
    last = null
  }
  box.addEventListener('pointerup', release)
  box.addEventListener('pointercancel', release)
  let before = performance.now()
  const frame = (now) => {
    if (!box.isConnected) return
    const scale = Math.min(2.5, (now - before) / FRAME_MS)
    before = now
    stepBodies(bodies, size, scale)
    resolveCollisions(bodies)
    keepInside(bodies, size)
    draw()
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

export function renderChips({ words, tapHint }) {
  const box = h('div', 'words-box')
  const chips = words.map((word, index) => {
    const chip = h('span', 'chip', word.word)
    chip.style.setProperty('--i', String(index))
    chip.style.fontSize = `${WORD_SIZES[wordSizeLevel(index, words.length)]}px`
    box.append(chip)
    return chip
  })
  box.addEventListener('click', (event) => event.stopPropagation())
  const start = () => {
    if (!box.isConnected || !box.clientWidth) return requestAnimationFrame(start)
    play(box, chips)
  }
  requestAnimationFrame(start)
  const wrap = h('div', 'words-wrap')
  wrap.append(box, h('p', 'tap-hint', tapHint))
  return wrap
}
