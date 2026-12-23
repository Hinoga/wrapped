import { makeBurst } from '../makeBurst.js'

export function barrage(width, height, random) {
  return Array.from({ length: 6 }, (_, index) => makeBurst(width * (0.15 + random() * 0.7), height * (0.15 + random() * 0.4), random, { delay: index * 0.45 })).flat()
}
