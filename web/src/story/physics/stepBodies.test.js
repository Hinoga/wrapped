import { test } from 'node:test'
import assert from 'node:assert/strict'
import { stepBodies } from './stepBodies.js'

const box = { width: 200, height: 100 }
const body = (overrides) => ({ x: 50, y: 40, w: 40, h: 20, vx: 2, vy: 1, pinned: false, ...overrides })

test('moves a body by its velocity', () => {
  const moving = body()
  stepBodies([moving], box)
  assert.ok(moving.x > 50 && moving.y > 40)
})

test('bounces off the right wall and stays inside', () => {
  const moving = body({ x: 159, vx: 5, vy: 0 })
  stepBodies([moving], box)
  assert.equal(moving.x, 160)
  assert.ok(moving.vx < 0)
})

test('bounces off the left and top walls', () => {
  const moving = body({ x: 0.5, y: 0.5, vx: -3, vy: -3 })
  stepBodies([moving], box)
  assert.equal(moving.x, 0)
  assert.equal(moving.y, 0)
  assert.ok(moving.vx > 0 && moving.vy > 0)
})

test('bounces off the bottom wall', () => {
  const moving = body({ y: 79, vy: 4, vx: 0 })
  stepBodies([moving], box)
  assert.equal(moving.y, 80)
  assert.ok(moving.vy < 0)
})

test('never leaves a body still: slow bodies ease back up to a gentle drift', () => {
  const idle = body({ vx: 0.02, vy: 0 })
  for (let frame = 0; frame < 400; frame += 1) stepBodies([idle], box)
  assert.ok(Math.hypot(idle.vx, idle.vy) >= 0.1)
})

test('a body that starts at rest begins to drift', () => {
  const still = body({ vx: 0, vy: 0 })
  stepBodies([still], box)
  assert.ok(still.vx > 0)
})

test('friction slows a fast body gradually instead of stopping it', () => {
  const fast = body({ vx: 8, vy: 0, x: 0 })
  stepBodies([fast], { width: 10000, height: 100 })
  assert.ok(fast.vx < 8 && fast.vx > 7.5)
})

test('a longer frame moves the body further', () => {
  const short = body({ vx: 2, vy: 0 })
  const long = body({ vx: 2, vy: 0 })
  stepBodies([short], box, 1)
  stepBodies([long], box, 2)
  assert.ok(long.x - 50 > short.x - 50)
})

test('does not move a pinned body', () => {
  const held = body({ pinned: true })
  stepBodies([held], box)
  assert.equal(held.x, 50)
  assert.equal(held.y, 40)
})
