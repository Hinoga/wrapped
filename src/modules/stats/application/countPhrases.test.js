import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countPhrases } from './countPhrases.js'

test('counts each phrase case-insensitively with stretched letters', () => {
  const counts = countPhrases(['Te amooo', 'te amo', 'MI AMOR', 'jajajaja', 'graciasss', 'Buenos días', 'buen día', 'te quiero', 'te extraño', 'mi vida', 'feliz', 'YA LLEGUE', 'ya llegue', 'ya llegaste'])
  assert.equal(counts.te_amo, 2)
  assert.equal(counts.mi_amor, 1)
  assert.equal(counts.jajaja, 1)
  assert.equal(counts.gracias, 1)
  assert.equal(counts.buenos_dias, 2)
  assert.equal(counts.te_quiero, 1)
  assert.equal(counts.te_extraño, 1)
  assert.equal(counts.mi_vida, 1)
  assert.equal(counts.feliz, 1)
  assert.equal(counts.ya_llegue, 2)
})

test('absent phrases are zero', () => {
  assert.equal(countPhrases(['hola']).te_amo, 0)
})
