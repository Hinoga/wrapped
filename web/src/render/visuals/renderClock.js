import { h } from '../h.js'
import { svg } from '../svg.js'

export function renderClock({ hours, peak, onPick }) {
  const max = Math.max(...hours)
  const root = svg('svg', { viewBox: '-110 -110 220 220', class: 'clock', role: 'img', 'aria-label': 'Mensajes por hora del día' })
  const label = svg('text', { x: 0, y: 8, class: 'clock-label', 'text-anchor': 'middle' })
  label.textContent = `${peak}:00`
  const ticks = hours.map((count, hour) => {
    const angle = (hour / 24) * 2 * Math.PI - Math.PI / 2
    const length = 12 + (count / max) * 40
    const line = svg('line', {
      x1: (Math.cos(angle) * 50).toFixed(2),
      y1: (Math.sin(angle) * 50).toFixed(2),
      x2: (Math.cos(angle) * (50 + length)).toFixed(2),
      y2: (Math.sin(angle) * (50 + length)).toFixed(2),
      class: hour === peak ? 'tick peak' : 'tick',
    })
    line.style.setProperty('--i', String(hour))
    root.append(line)
    return line
  })
  root.addEventListener('click', (event) => {
    event.stopPropagation()
    const box = root.getBoundingClientRect()
    const dx = event.clientX - (box.left + box.width / 2)
    const dy = event.clientY - (box.top + box.height / 2)
    const turn = (Math.atan2(dy, dx) + Math.PI / 2) / (2 * Math.PI)
    const hour = Math.round(((turn + 1) % 1) * 24) % 24
    ticks.forEach((tick, index) => tick.classList.toggle('selected', index === hour))
    label.textContent = `${hour}:00`
    onPick(hour)
  })
  root.append(label)
  const wrap = h('div', 'clock-wrap')
  wrap.append(root)
  return wrap
}
