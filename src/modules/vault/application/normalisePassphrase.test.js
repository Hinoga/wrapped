import { test } from 'node:test'
import assert from 'node:assert/strict'
import { normalisePassphrase } from './normalisePassphrase.js'

test('lowercases and drops dashes and whitespace', () => {
  assert.equal(normalisePassphrase(' ABCD-ef gh\tJK '), 'abcdefghjk')
})
