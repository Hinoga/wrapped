import { test } from 'node:test'
import assert from 'node:assert/strict'
import { publishQuote } from './publishQuote.js'

test('keeps only date, text and from', () => {
  assert.deepEqual(publishQuote({ date: 'd', text: 't', from: 'yo', who: 'Ana' }), { date: 'd', text: 't', from: 'yo' })
})

test('returns null for a missing quote', () => {
  assert.equal(publishQuote(undefined), null)
  assert.equal(publishQuote(null), null)
})
