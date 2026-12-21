import { h } from '../h.js'

export function renderMosaic({ photos }) {
  const wrap = h('div', 'mosaic')
  photos.forEach((src, index) => {
    const tile = h('img', 'tile')
    tile.src = src
    tile.alt = ''
    tile.decoding = 'async'
    tile.style.setProperty('--i', String(index))
    tile.style.setProperty('--r', `${((index * 7) % 9) - 4}deg`)
    wrap.append(tile)
  })
  return wrap
}
