export function sceneDates(scene) {
  if (scene.type === 'pick') return scene.cards.map((card) => card.date)
  return [scene.date, scene.quote?.date].filter(Boolean)
}
