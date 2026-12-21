export function sceneTexts(scene) {
  if (scene.type === 'quote') return [scene.text]
  if (scene.type === 'moment') return [scene.title, scene.caption, scene.quote?.text].filter(Boolean)
  if (scene.type === 'pick') return [scene.headline, scene.sub, ...scene.cards.map((card) => card.text)]
  return [scene.headline, scene.sub]
}
