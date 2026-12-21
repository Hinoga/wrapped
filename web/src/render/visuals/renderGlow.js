import { h } from '../h.js'

const HEARTS = 12

export function renderGlow({ hearts = false }) {
  const glow = h('div', 'glow')
  glow.setAttribute('aria-hidden', 'true')
  if (!hearts) return glow
  const wrap = h('div', 'glow-wrap')
  wrap.append(glow)
  for (let index = 0; index < HEARTS; index += 1) {
    const heart = h('span', 'float-heart', '♥')
    heart.style.setProperty('--x', `${(index * 29 + 6) % 94}%`)
    heart.style.setProperty('--d', `${(index % 6) * 0.8}s`)
    heart.style.setProperty('--t', `${7 + (index % 5)}s`)
    heart.style.setProperty('--s', `${10 + (index % 4) * 4}px`)
    heart.setAttribute('aria-hidden', 'true')
    wrap.append(heart)
  }
  return wrap
}
