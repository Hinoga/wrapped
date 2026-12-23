import { h } from '../../render/h.js'
import { shuffle } from '../../countdown/shuffle.js'
import { catchPace } from './catchPace.js'
import { catchTarget } from './catchTarget.js'

const TARGET_SHARE = 0.45

export function renderCatchGame({ emojis, seconds, intro, rule, win, lose, goal }, { sound, haptics, random }) {
  const wrap = h('div', 'game catch')
  const status = h('p', 'game-status', intro)
  const target = h('div', 'catch-target')
  const targetLabel = h('span', '', rule)
  const targetEmoji = h('span', 'catch-target-emoji', '')
  target.append(targetLabel, targetEmoji)
  target.hidden = true
  const area = h('div', 'catch-area')
  const start = h('button', 'game-button', 'Empezar')
  start.type = 'button'
  area.append(start)
  wrap.append(status, target, area)

  const play = () => {
    start.remove()
    let score = 0
    let running = true
    let current = ''
    const order = shuffle(emojis, random)
    const startedAt = performance.now()
    const endsAt = startedAt + seconds * 1000
    const show = () => {
      status.textContent = `${Math.max(0, Math.ceil((endsAt - performance.now()) / 1000))} s · ${score}`
    }
    const refreshTarget = () => {
      const next = catchTarget(order, performance.now() - startedAt)
      if (next === current) return
      current = next
      targetEmoji.textContent = next
      targetEmoji.classList.remove('swap')
      void targetEmoji.offsetWidth
      targetEmoji.classList.add('swap')
      sound.play('wink')
    }
    const finish = () => {
      running = false
      target.hidden = true
      area.querySelectorAll('.catch-item').forEach((node) => node.remove())
      status.textContent = (score >= goal ? win : lose).replace('{score}', String(score))
      start.textContent = 'Otra vez'
      area.append(start)
      sound.play('sparkle')
    }
    const spawn = () => {
      if (!running) return
      const share = (performance.now() - startedAt) / (seconds * 1000)
      const pace = catchPace(share)
      const glyph = random() < TARGET_SHARE ? current : emojis[Math.floor(random() * emojis.length)]
      const bubble = h('button', 'catch-item', glyph)
      bubble.type = 'button'
      bubble.style.left = `${6 + random() * 78}%`
      bubble.style.animationDuration = `${pace.fall * (0.85 + random() * 0.3)}s`
      bubble.addEventListener('animationend', () => bubble.remove())
      bubble.addEventListener('click', (event) => event.stopPropagation())
      bubble.addEventListener('pointerdown', (event) => {
        event.stopPropagation()
        event.preventDefault()
        sound.unlock()
        if (!running || bubble.classList.contains('popped')) return
        bubble.classList.add('popped')
        if (glyph === current) {
          score += 1
          sound.play('pop')
          haptics.pulse(6)
        } else {
          score = Math.max(0, score - 1)
          bubble.classList.add('wrong')
          sound.play('wink')
          haptics.pulse(20)
        }
        show()
        setTimeout(() => bubble.remove(), 260)
      })
      area.append(bubble)
      setTimeout(spawn, pace.gap * (0.8 + random() * 0.4))
    }
    const timer = setInterval(() => {
      if (!wrap.isConnected) {
        running = false
        return clearInterval(timer)
      }
      if (performance.now() >= endsAt) {
        clearInterval(timer)
        return finish()
      }
      refreshTarget()
      show()
    }, 200)
    target.hidden = false
    refreshTarget()
    show()
    spawn()
  }
  start.addEventListener('click', (event) => {
    event.stopPropagation()
    sound.unlock()
    play()
  })
  return wrap
}
