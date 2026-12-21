import { h } from './h.js'

export function renderMuteButton(sound) {
  const button = h('button', 'mute', '🔊')
  button.type = 'button'
  button.setAttribute('aria-label', 'Silenciar sonido')
  button.addEventListener('click', (event) => {
    event.stopPropagation()
    sound.setMuted(!sound.isMuted())
    button.textContent = sound.isMuted() ? '🔇' : '🔊'
    button.setAttribute('aria-label', sound.isMuted() ? 'Activar sonido' : 'Silenciar sonido')
  })
  return button
}
