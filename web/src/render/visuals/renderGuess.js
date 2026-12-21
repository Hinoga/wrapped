import { h } from '../h.js'
import { renderClock } from './renderClock.js'
import { formatNumber } from '../../format/formatNumber.js'

export function renderGuess({ question, hours, peak, options, tapHint, countLabel }) {
  const wrap = h('div', 'guess')
  const ask = h('div', 'guess-ask')
  ask.append(h('p', 'guess-question', question))
  const choices = h('div', 'guess-options')
  const result = h('p', 'guess-result')
  const readout = h('p', 'readout filled')
  const describe = (hour) => readout.replaceChildren(h('strong', '', `${hour}:00`), h('span', '', `${formatNumber(hours[hour])} ${countLabel}`))
  describe(peak)
  const clock = renderClock({ hours, peak, onPick: describe })
  const reveal = h('div', 'guess-reveal')
  reveal.append(result, clock, readout, h('p', 'tap-hint', tapHint))
  for (const option of options) {
    const button = h('button', 'guess-option', option.label)
    button.type = 'button'
    button.addEventListener('click', (event) => {
      event.stopPropagation()
      result.textContent = option.hour === peak ? '¡Exacto!' : 'Casi. Fue esta:'
      wrap.classList.add('revealed')
    })
    choices.append(button)
  }
  ask.append(choices)
  wrap.append(ask, reveal)
  return wrap
}
