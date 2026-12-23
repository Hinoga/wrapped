import { publishQuote } from './publishQuote.js'

export function publishScene(scene) {
  if (scene.type === 'quote') return { type: 'quote', ...publishQuote(scene) }
  if (scene.type === 'moment') {
    return {
      type: 'moment',
      date: scene.date,
      title: scene.title,
      caption: scene.caption,
      photos: scene.photos,
      peak: Boolean(scene.peak),
      scratch: Boolean(scene.scratch),
      quote: publishQuote(scene.quote),
    }
  }
  if (scene.type === 'pick') return { type: 'pick', headline: scene.headline, sub: scene.sub, cards: scene.cards.map(publishQuote) }
  if (scene.type === 'mosaic') return { type: 'mosaic', headline: scene.headline, sub: scene.sub }
  throw new Error(`Unknown scene type "${scene.type}"`)
}
