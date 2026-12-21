import { test } from 'node:test'
import assert from 'node:assert/strict'
import { timestampOf } from './timestampOf.js'

test('returns UTC milliseconds for the message moment', () => {
  assert.equal(timestampOf({ date: '2026-01-01', hour: 1, minute: 2, second: 3 }), Date.UTC(2026, 0, 1, 1, 2, 3))
})
