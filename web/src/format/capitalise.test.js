import { test } from 'node:test'
import assert from 'node:assert/strict'
import { capitalise } from './capitalise.js'

test('uppercases the first letter only', () => {
  assert.equal(capitalise('marzo'), 'Marzo')
})
