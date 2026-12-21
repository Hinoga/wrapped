import { test } from 'node:test'
import assert from 'node:assert/strict'
import { normaliseWord } from './normaliseWord.js'

test('lowercases and collapses stretched letters', () => {
  assert.equal(normaliseWord('AMOOOR'), 'amor')
  assert.equal(normaliseWord('amoor'), 'amor')
  assert.equal(normaliseWord('hoolaaa'), 'hola')
})

test('keeps legitimate double consonants', () => {
  assert.equal(normaliseWord('carro'), 'carro')
})
