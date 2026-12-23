import { formatDate } from '../../format/formatDate.js'
import { voiceLabel } from '../voiceLabel.js'

export function momentScene(scene, index, photos, names) {
  return {
    id: `moment-${index}`,
    chapter: 2,
    cue: scene.peak ? 'bell' : 'photo',
    theme: scene.peak ? 'night' : 'cream',
    kicker: formatDate(scene.date),
    headline: scene.title,
    sub: scene.caption,
    quote: scene.quote ? { text: scene.quote.text, label: voiceLabel(scene.quote.from, scene.quote.date, names) } : null,
    interaction: scene.scratch ? 'scratch' : null,
    hint: scene.scratch ? 'Rasca la foto con el dedo' : '',
    visual: { type: 'photos', peak: scene.peak, index, photos: scene.photos.map((name) => ({ src: photos[name], alt: scene.title })) },
  }
}
