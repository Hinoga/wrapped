import { test } from 'node:test'
import assert from 'node:assert/strict'
import { voiceLabel } from './voiceLabel.js'

const names = { yo: 'Leo', tu: 'Ana' }

test('labels the writer with their configured name and the formatted date', () => {
  assert.equal(voiceLabel('yo', '2026-03-15', names), 'Leo · 15 de marzo')
})

test('labels the other voice with their configured name and the formatted date', () => {
  assert.equal(voiceLabel('tu', '2026-07-25', names), 'Ana · 25 de julio')
})
