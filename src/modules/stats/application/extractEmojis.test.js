import { test } from 'node:test'
import assert from 'node:assert/strict'
import { extractEmojis } from './extractEmojis.js'

test('counts emoji graphemes and strips FE0F', () => {
  assert.deepEqual(extractEmojis(['❤️❤', '👍🏽 x', '😂']), [
    { emoji: '❤', count: 2 },
    { emoji: '👍🏽', count: 1 },
    { emoji: '😂', count: 1 },
  ])
})

test('honours the limit', () => {
  assert.equal(extractEmojis(['😂❤😍'], 2).length, 2)
})
