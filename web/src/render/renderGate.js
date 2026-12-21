import { h } from './h.js'
import { renderScreen } from './renderScreen.js'

export function renderGate(onSubmit) {
  const form = h('form', 'gate')
  const input = h('input', 'gate-input')
  input.type = 'text'
  input.autocomplete = 'off'
  input.autocapitalize = 'none'
  input.spellcheck = false
  input.placeholder = 'clave'
  input.setAttribute('aria-label', 'Clave')
  const button = h('button', 'gate-button', 'Abrir')
  button.type = 'submit'
  const message = h('p', 'gate-message')
  message.setAttribute('role', 'status')
  form.append(input, button, message)
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    onSubmit(input.value, message)
  })
  return renderScreen('plum', 'Para ti.', 'Escribe la clave de la carta.', [form])
}
