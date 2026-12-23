import { mountTapSpot, mountHoldSpot, mountCellSpot } from './spots.js'

const SPOTS = { tap: mountTapSpot, hold: mountHoldSpot, cell: mountCellSpot }

export function mountHunt(node, slide, { items, store, collect }) {
  items
    .filter((item) => item.spot.slide === slide.id)
    .forEach((item) => SPOTS[item.spot.gesture](node, item, { collect: (source) => collect(item.id, source), isFound: () => store.found().includes(item.id) }))
}
