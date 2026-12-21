import { h } from '../h.js'

export function renderQuote({ text }) {
  const node = h('blockquote', text.length > 160 ? 'quote long' : 'quote')
  text.split(' ').forEach((word, index) => {
    const span = h('span', 'word', `${word} `)
    span.style.setProperty('--i', String(index))
    node.append(span)
  })
  return node
}
