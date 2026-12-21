import { h } from '../h.js'

export function renderPhotos({ photos, peak, index }) {
  const wrap = h('div', `polaroids n${photos.length}${peak ? ' peak' : ''}`)
  photos.forEach((photo, position) => {
    const frame = h('div', `polaroid tilt${(index + position) % 3}`)
    frame.style.setProperty('--i', String(position))
    frame.append(h('i', 'tape'))
    const image = h('img')
    image.src = photo.src
    image.alt = photo.alt
    image.decoding = 'async'
    frame.append(image)
    wrap.append(frame)
  })
  return wrap
}
