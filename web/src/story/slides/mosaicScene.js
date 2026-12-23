export function mosaicScene(scene, index, photos) {
  return {
    id: `mosaic-${index}`,
    chapter: 3,
    cue: 'sparkle',
    theme: 'cream',
    kicker: 'Todo el año',
    headline: scene.headline,
    sub: scene.sub,
    interaction: 'flip',
    hint: 'Voltea cada cuadro',
    visual: { type: 'mosaic', photos: Object.values(photos) },
  }
}
