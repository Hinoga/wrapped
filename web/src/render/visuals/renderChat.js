import { h } from '../h.js'
import { formatDate } from '../../format/formatDate.js'

const WAVE = [6, 12, 8, 16, 10, 20, 14, 8, 18, 12, 6, 16, 10, 14, 8, 12, 18, 10, 6, 12]

function renderAudio() {
  const player = h('span', 'wa-audio')
  const wave = h('span', 'wa-wave')
  for (const height of WAVE) {
    const bar = h('i')
    bar.style.height = `${height}px`
    wave.append(bar)
  }
  player.append(h('b', 'wa-play', '▶'), wave, h('span', 'wa-mic', '🎙'))
  return player
}

export function renderChat({ day, messages }) {
  const wrap = h('div', 'wa')
  const body = h('div', 'wa-body')
  body.append(h('span', 'wa-day', formatDate(day)))
  messages.forEach((message, index) => {
    const bubble = h('p', message.from === 'yo' ? 'wa-msg in' : 'wa-msg out')
    bubble.style.setProperty('--i', String(index))
    const content = message.kind === 'audio' ? renderAudio() : h('span', '', message.text)
    const meta = h('small', 'wa-meta', message.from === 'yo' ? message.time : `${message.time} ✓✓`)
    bubble.append(content, meta)
    body.append(bubble)
  })
  wrap.append(body)
  return wrap
}
