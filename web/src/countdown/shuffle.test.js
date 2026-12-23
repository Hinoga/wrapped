import { test } from 'node:test'
import assert from 'node:assert/strict'
import { shuffle } from './shuffle.js'

test('reorders using the random source and keeps every item once', () => {
  const items = ['a', 'b', 'c', 'd']
  const result = shuffle(items, () => 0)
  assert.deepEqual(result, ['b', 'c', 'd', 'a'])
  assert.deepEqual(items, ['a', 'b', 'c', 'd'])
})

test('handles empty and single lists', () => {
  assert.deepEqual(shuffle([], Math.random), [])
  assert.deepEqual(shuffle(['a'], Math.random), ['a'])
})
