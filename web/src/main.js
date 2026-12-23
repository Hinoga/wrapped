import { decryptPayload } from '../../src/modules/vault/application/decryptPayload.js'
import { getPhase } from './schedule/getPhase.js'
import { readPassphraseFromHash } from './gate/readPassphraseFromHash.js'
import { renderGate } from './render/renderGate.js'
import { renderCountdown } from './render/renderCountdown.js'
import { renderExpired } from './render/renderExpired.js'
import { runCountdown } from './countdown/runCountdown.js'
import { createBrowserClock } from './countdown/createBrowserClock.js'
import { shuffle } from './countdown/shuffle.js'
import { startStory } from './story/startStory.js'

const root = document.getElementById('app')
const { schedule, vault } = JSON.parse(document.getElementById('vault').textContent)

function play(payload) {
  history.replaceState(null, '', location.pathname + location.search)
  startStory(root, payload)
}

function enter(payload) {
  if (getPhase(schedule, new Date()) !== 'countdown') return play(payload)
  const view = renderCountdown(schedule.unlock_date)
  root.replaceChildren(view.element)
  runCountdown({
    schedule,
    teasers: shuffle(payload.config.teasers, Math.random),
    view,
    clock: createBrowserClock(),
    onDone: () => play(payload),
  })
}

async function open(passphrase, message) {
  message.textContent = 'Abriendo…'
  try {
    enter(await decryptPayload(vault, passphrase))
  } catch (error) {
    message.textContent = error.message === 'wrong-passphrase' ? 'Esa clave no es. Revísala en la carta.' : 'No se pudo abrir en este navegador. Prueba con Safari o Chrome.'
  }
}

if (getPhase(schedule, new Date()) === 'expired') root.replaceChildren(renderExpired())
else {
  const fromLink = readPassphraseFromHash(location.hash)
  const gate = renderGate(open)
  root.replaceChildren(gate)
  if (fromLink) open(fromLink, gate.querySelector('.gate-message'))
}
