import { decryptPayload } from '../../src/modules/vault/application/decryptPayload.js'
import { getPhase } from './schedule/getPhase.js'
import { readPassphraseFromHash } from './gate/readPassphraseFromHash.js'
import { renderGate } from './render/renderGate.js'
import { renderCountdown } from './render/renderCountdown.js'
import { renderExpired } from './render/renderExpired.js'
import { startStory } from './story/startStory.js'

const root = document.getElementById('app')
const { schedule, vault } = JSON.parse(document.getElementById('vault').textContent)

async function open(passphrase, message) {
  message.textContent = 'Abriendo…'
  try {
    const payload = await decryptPayload(vault, passphrase)
    history.replaceState(null, '', location.pathname + location.search)
    startStory(root, payload)
  } catch (error) {
    message.textContent = error.message === 'wrong-passphrase' ? 'Esa clave no es. Revísala en la carta.' : 'No se pudo abrir en este navegador. Prueba con Safari o Chrome.'
  }
}

function showGate() {
  const fromLink = readPassphraseFromHash(location.hash)
  const gate = renderGate(open)
  root.replaceChildren(gate)
  if (fromLink) open(fromLink, gate.querySelector('.gate-message'))
}

function show() {
  const phase = getPhase(schedule, new Date())
  if (phase === 'expired') root.replaceChildren(renderExpired())
  else if (phase === 'countdown') {
    root.replaceChildren(renderCountdown(schedule.unlock_date, new Date()))
    setTimeout(show, 30000)
  } else showGate()
}

show()
