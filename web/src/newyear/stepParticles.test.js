import { test } from 'node:test'
import assert from 'node:assert/strict'
import { stepParticles } from './stepParticles.js'
import { makeBurst } from './makeBurst.js'
import { EFFECTS } from './effects/index.js'

const spark = (patch = {}) => ({ kind: 'spark', x: 0, y: 0, vx: 10, vy: 0, g: 100, life: 1, ttl: 1, delay: 0, ...patch })

test('moves a particle and applies gravity', () => {
  const [moved] = stepParticles([spark()], 0.1)
  assert.equal(moved.x, 1)
  assert.equal(moved.vy, 10)
  assert.ok(moved.life < 1)
})

test('waits out its delay before moving', () => {
  const [waiting] = stepParticles([spark({ delay: 0.5 })], 0.2)
  assert.equal(waiting.x, 0)
  assert.ok(Math.abs(waiting.delay - 0.3) < 1e-9)
})

test('drops particles whose life ended and never mutates the input', () => {
  const input = [spark({ life: 0.05 })]
  assert.deepEqual(stepParticles(input, 0.1), [])
  assert.equal(input[0].life, 0.05)
})

test('a burst has the requested count, starts at the point and is repeatable', () => {
  const burst = makeBurst(5, 6, () => 0.5, { count: 10 })
  assert.equal(burst.length, 10)
  assert.ok(burst.every((particle) => particle.x === 5 && particle.y === 6))
  assert.deepEqual(burst, makeBurst(5, 6, () => 0.5, { count: 10 }))
})

test('every effect produces particles that fade out eventually', () => {
  for (const effect of EFFECTS) {
    let particles = effect(390, 844, () => 0.4)
    assert.ok(particles.length > 0)
    for (let step = 0; step < 1200 && particles.length; step += 1) particles = stepParticles(particles, 0.05)
    assert.equal(particles.length, 0)
  }
})
