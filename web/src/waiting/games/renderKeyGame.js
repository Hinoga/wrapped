import { h } from '../../render/h.js'

export function renderKeyGame({ lines, holdMs, intro }, { sound, haptics }) {
  const wrap = h('div', 'game key')
  const status = h('p', 'game-status', intro)
  const key = h('button', 'key-button')
  key.type = 'button'
  key.setAttribute('aria-label', 'Mantén presionada la llave')
  const ring = h('i', 'key-ring')
  key.append(ring, h('span', 'key-emoji', '🗝️'))
  const note = h('div', 'key-note')
  wrap.append(status, key, note)
  let startedAt = 0
  let frame = 0
  let opened = false

  const step = () => {
    if (!wrap.isConnected) return
    const share = Math.min(1, (performance.now() - startedAt) / holdMs)
    key.style.setProperty('--fill', String(share))
    if (share >= 1) return open()
    frame = requestAnimationFrame(step)
  }
  const open = () => {
    opened = true
    cancelAnimationFrame(frame)
    key.classList.add('open')
    status.textContent = '¡Se abrió!'
    lines.forEach((text, index) => {
      const line = h('p', 'key-line', text)
      line.style.setProperty('--i', String(index))
      note.append(line)
    })
    sound.play('finale')
    haptics.pulse([30, 80, 30, 400, 30])
  }
  const release = () => {
    if (opened) return
    cancelAnimationFrame(frame)
    key.style.setProperty('--fill', '0')
  }
  key.addEventListener('pointerdown', (event) => {
    event.stopPropagation()
    sound.unlock()
    if (opened) return
    startedAt = performance.now()
    haptics.pulse(8)
    frame = requestAnimationFrame(step)
  })
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) key.addEventListener(type, release)
  key.addEventListener('click', (event) => {
    event.stopPropagation()
    sound.unlock()
  })
  key.addEventListener('contextmenu', (event) => event.preventDefault())
  return wrap
}
