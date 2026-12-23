import { mountTapSpot, mountHoldSpot, mountCellSpot } from './spots.js'

const SPOTS = { tap: mountTapSpot, hold: mountHoldSpot, cell: mountCellSpot }

export function mountHunt(node, slide, { items, found, collect }) {
  items
    .filter((item) => item.spot.slide === slide.id && !found.includes(item.id))
    .forEach((item) => SPOTS[item.spot.gesture](node, item, (source) => collect(item.id, source)))
}
