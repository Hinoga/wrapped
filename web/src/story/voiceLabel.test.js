import { test } from 'node:test'
import assert from 'node:assert/strict'
import { voiceLabel } from './voiceLabel.js'

test('labels the writer as Yo with the formatted date', () => {
  assert.equal(voiceLabel('yo', '2026-03-15'), 'Yo · 15 de marzo')
})

test('labels the other voice as Tú with the formatted date', () => {
  assert.equal(voiceLabel('tu', '2026-07-25'), 'Tú · 25 de julio')
})
