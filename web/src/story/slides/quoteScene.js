import { voiceLabel } from '../voiceLabel.js'

export function quoteScene(scene, index) {
  return {
    id: `quote-${index}`,
    chapter: 2,
    cue: 'quote',
    theme: index % 2 === 0 ? 'plum' : 'wine',
    kicker: voiceLabel(scene.from, scene.date),
    headline: '',
    sub: '',
    visual: { type: 'quote', text: scene.text, from: scene.from },
  }
}
