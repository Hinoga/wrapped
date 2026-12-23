import { scratchPhotos } from './scratchPhotos.js'
import { flipTiles } from './flipTiles.js'

const INTERACTIONS = { scratch: scratchPhotos, flip: flipTiles }

export function mountInteraction(node, slide, context) {
  if (slide.interaction) INTERACTIONS[slide.interaction](node, context)
}
