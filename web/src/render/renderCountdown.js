import { h } from './h.js'
import { renderScreen } from './renderScreen.js'
import { timeUntil } from '../schedule/timeUntil.js'

export function renderCountdown(unlockDate, now) {
  const { days, hours, minutes } = timeUntil(unlockDate, now)
  const day = Number(unlockDate.slice(8))
  const clock = h('p', 'countdown', `${days} d · ${hours} h · ${minutes} min`)
  return renderScreen('cream', `Todavía no es ${day}.`, 'Tu regalo se abre en:', [clock])
}
