import { h } from './h.js'

export function renderScreen(theme, headline, sub, extras = []) {
  const section = h('section', `slide screen theme-${theme}`)
  const inner = h('div', 'slide-inner')
  inner.append(h('h1', 'headline', headline))
  if (sub) inner.append(h('p', 'sub', sub))
  inner.append(...extras)
  section.append(inner)
  return section
}
