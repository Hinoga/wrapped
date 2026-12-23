import { makeBurst } from '../makeBurst.js'

export function ringBurst(width, height, random) {
  return [
    ...makeBurst(width / 2, height * 0.35, random, { count: 120, speed: 320, color: '#ffb347' }),
    ...makeBurst(width / 2, height * 0.35, random, { count: 60, speed: 170, color: '#fff3e6', delay: 0.15 }),
  ]
}
