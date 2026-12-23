import { shuffle } from '../../countdown/shuffle.js'

export function dealPairs(pairs, random) {
  const cards = pairs.flatMap((pair, index) => [0, 1].map((copy) => ({ id: `${index}-${copy}`, pairId: index, emoji: pair.emoji, label: pair.label })))
  return shuffle(cards, random)
}
