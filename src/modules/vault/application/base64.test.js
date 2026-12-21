import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bytesToBase64, base64ToBytes } from './base64.js'

test('round trips bytes including large buffers', () => {
  const bytes = Uint8Array.from({ length: 100000 }, (_, index) => index % 256)
  assert.deepEqual(base64ToBytes(bytesToBase64(bytes)), bytes)
})

test('matches node base64', () => {
  assert.equal(bytesToBase64(Uint8Array.from([1, 2, 3, 250])), Buffer.from([1, 2, 3, 250]).toString('base64'))
})
