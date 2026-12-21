import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hourPhrase } from './hourPhrase.js'

test('evening hours are de la noche', () => {
  assert.equal(hourPhrase(19), '7 de la noche')
  assert.equal(hourPhrase(23), '11 de la noche')
})

test('noon is del mediodía', () => {
  assert.equal(hourPhrase(12), '12 del mediodía')
})

test('small hours are de la madrugada, midnight is 12', () => {
  assert.equal(hourPhrase(3), '3 de la madrugada')
  assert.equal(hourPhrase(0), '12 de la madrugada')
})

test('morning and afternoon', () => {
  assert.equal(hourPhrase(9), '9 de la mañana')
  assert.equal(hourPhrase(15), '3 de la tarde')
  assert.equal(hourPhrase(18), '6 de la tarde')
})
