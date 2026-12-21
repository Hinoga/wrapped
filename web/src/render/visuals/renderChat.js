import { h } from '../h.js'

export function renderChat({ contact, status, messages }) {
  const wrap = h('div', 'wa')
  const head = h('div', 'wa-head')
  const name = h('div', 'wa-name')
  name.append(h('strong', '', contact), h('small', '', status))
  head.append(h('span', 'wa-avatar', contact[0]), name)
  const body = h('div', 'wa-body')
  messages.forEach((message, index) => {
    const bubble = h('p', message.from === 'yo' ? 'wa-msg in' : 'wa-msg out')
    bubble.style.setProperty('--i', String(index))
    const meta = h('small', 'wa-meta', message.from === 'yo' ? message.time : `${message.time} ✓✓`)
    bubble.append(h('span', '', message.text), meta)
    body.append(bubble)
  })
  wrap.append(head, body)
  return wrap
}
