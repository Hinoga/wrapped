import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createTextFilter } from './createTextFilter.js'

const usable = createTextFilter(['secreto', '2026-03-10'])

test('accepts a clean message', () => {
  assert.equal(usable({ text: 'te quiero', date: '2026-01-01' }), true)
})

test('rejects messages with identifiers', () => {
  assert.equal(usable({ text: 'https://example.com', date: '2026-01-01' }), false)
})

test('rejects messages with sensitive topics', () => {
  assert.equal(usable({ text: 'la contraseña', date: '2026-01-01' }), false)
})

test('rejects excluded keywords', () => {
  assert.equal(usable({ text: 'un SECRETO', date: '2026-01-01' }), false)
})

test('rejects excluded dates', () => {
  assert.equal(usable({ text: 'hola', date: '2026-03-10' }), false)
})
