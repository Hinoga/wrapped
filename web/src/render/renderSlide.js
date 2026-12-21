import { h } from './h.js'
import { renderVisual } from './visuals/renderVisual.js'

const LEADING = ['counter', 'photos']

export function renderSlide(slide) {
  const classes = ['slide', `theme-${slide.theme}`, `v-${slide.visual.type}`]
  if (slide.quote) classes.push('has-quote')
  const section = h('section', classes.join(' '))
  const inner = h('div', 'slide-inner')
  if (slide.kicker) inner.append(h('p', 'kicker', slide.kicker))
  const visual = renderVisual(slide.visual)
  const headline = slide.headline ? h('h1', 'headline', slide.headline) : null
  const sub = slide.sub ? h('p', 'sub', slide.sub) : null
  const quote = slide.quote ? h('blockquote', 'aside-quote') : null
  if (quote) quote.append(h('span', '', slide.quote.text), h('em', '', slide.quote.label))
  const lines = slide.lines?.length ? renderLines(slide.lines, slide.linesStart) : null
  const signature = slide.signature ? h('p', 'signature', slide.signature) : null
  if (signature) signature.style.setProperty('--i', String((slide.lines?.length ?? 0) + 1))
  const note = slide.note ? h('p', 'note', slide.note) : null
  const hint = slide.hint ? h('p', 'hint', slide.hint) : null
  const parts = LEADING.includes(slide.visual.type) ? [visual, headline, sub, lines, quote, signature, note] : [headline, visual, sub, lines, quote, signature, note]
  inner.append(...parts.filter(Boolean))
  section.append(inner)
  if (hint) section.append(hint)
  return section
}

function renderLines(lines) {
  const list = h('div', 'story-lines')
  lines.forEach((text, index) => {
    const line = h('p', 'story-line', text)
    line.style.setProperty('--i', String(index))
    list.append(line)
  })
  return list
}
