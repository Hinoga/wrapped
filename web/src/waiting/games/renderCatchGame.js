import { h } from '../../render/h.js'

export function renderCatchGame({ emojis, seconds, intro }, { sound, haptics, random }) {
  const wrap = h('div', 'game catch')
  const status = h('p', 'game-status', intro)
  const area = h('div', 'catch-area')
  const start = h('button', 'game-button', 'Empezar')
  start.type = 'button'
  area.append(start)
  wrap.append(status, area)
  let best = 0

  const play = () => {
    start.remove()
    let score = 0
    let running = true
    const endsAt = performance.now() + seconds * 1000
    const show = () => {
      status.textContent = `${Math.max(0, Math.ceil((endsAt - performance.now()) / 1000))} s · ${score}`
    }
    const finish = () => {
      running = false
      area.querySelectorAll('.catch-item').forEach((node) => node.remove())
      best = Math.max(best, score)
      status.textContent = `Atrapaste ${score}. Tu mejor: ${best}.`
      start.textContent = 'Otra vez'
      area.append(start)
      sound.play('sparkle')
    }
    const spawn = () => {
      if (!running) return
      const bubble = h('button', 'catch-item', emojis[Math.floor(random() * emojis.length)])
      bubble.type = 'button'
      bubble.style.left = `${6 + random() * 78}%`
      bubble.style.animationDuration = `${2.8 + random() * 1.8}s`
      bubble.addEventListener('animationend', () => bubble.remove())
      bubble.addEventListener('click', (event) => event.stopPropagation())
      bubble.addEventListener('pointerdown', (event) => {
        event.stopPropagation()
        event.preventDefault()
        sound.unlock()
        if (!running || bubble.classList.contains('popped')) return
        bubble.classList.add('popped')
        score += 1
        sound.play('pop')
        haptics.pulse(6)
        show()
        setTimeout(() => bubble.remove(), 220)
      })
      area.append(bubble)
      setTimeout(spawn, 380 + random() * 320)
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
      show()
    }, 200)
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
