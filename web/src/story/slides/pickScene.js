import { voiceLabel } from '../voiceLabel.js'

export function pickScene(scene, index, photos, names) {
  return {
    id: `pick-${index}`,
    chapter: 2,
    cue: 'flip',
    theme: 'coral',
    kicker: 'Una al azar',
    headline: scene.headline,
    sub: scene.sub,
    visual: { type: 'pick', cards: scene.cards.map((card) => ({ text: card.text, label: voiceLabel(card.from, card.date, names) })) },
  }
}
