import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countTerms } from './countTerms.js'

const terms = [{ match: 'buenos dias', label: 'buenos días' }, { match: 'te amo', label: 'te amo' }]

test('counts a two-word expression as one term, ignoring accents and case', () => {
  const result = countTerms(['Buenos días mi vida', 'buenos dias', 'muy buenos'], terms)
  assert.deepEqual(result[0], { label: 'buenos días', count: 2 })
})

test('matches stretched letters', () => {
  const result = countTerms(['te amooo', 'TE AMO mucho', 'te amoo'], terms)
  assert.equal(result[1].count, 3)
})

test('does not match across a different word boundary', () => {
  assert.equal(countTerms(['ante amor', 'te amorcito'], terms)[1].count, 0)
})

test('counts repeated occurrences in one message', () => {
  assert.equal(countTerms(['te amo te amo te amo'], terms)[1].count, 3)
})

test('returns zero for terms that never appear and keeps the order', () => {
  const result = countTerms(['hola'], terms)
  assert.deepEqual(result.map((entry) => entry.label), ['buenos días', 'te amo'])
  assert.deepEqual(result.map((entry) => entry.count), [0, 0])
})
