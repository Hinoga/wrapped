import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dealPairs } from './dealPairs.js'

const pairs = [{ emoji: 'a', label: 'A' }, { emoji: 'b', label: 'B' }, { emoji: 'c', label: 'C' }]

test('deals two cards per pair with unique ids', () => {
  const deck = dealPairs(pairs, () => 0.3)
  assert.equal(deck.length, 6)
  assert.equal(new Set(deck.map((card) => card.id)).size, 6)
  for (const index of [0, 1, 2]) assert.equal(deck.filter((card) => card.pairId === index).length, 2)
})

test('the same random source gives the same order and a different one changes it', () => {
  const first = dealPairs(pairs, () => 0.1).map((card) => card.id)
  assert.deepEqual(first, dealPairs(pairs, () => 0.1).map((card) => card.id))
  assert.notDeepEqual(first, dealPairs(pairs, () => 0.9).map((card) => card.id))
})
