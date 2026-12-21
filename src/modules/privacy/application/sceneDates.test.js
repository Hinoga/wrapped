import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sceneDates } from './sceneDates.js'

test('a quote scene yields its date', () => {
  assert.deepEqual(sceneDates({ type: 'quote', date: '2026-01-01', text: 'x', from: 'yo' }), ['2026-01-01'])
})

test('a moment yields its date and its quote date when present', () => {
  assert.deepEqual(sceneDates({ type: 'moment', date: '2026-01-01', quote: { date: '2026-01-02' } }), ['2026-01-01', '2026-01-02'])
  assert.deepEqual(sceneDates({ type: 'moment', date: '2026-01-01', quote: null }), ['2026-01-01'])
})

test('a pick yields every card date', () => {
  assert.deepEqual(sceneDates({ type: 'pick', cards: [{ date: '2026-01-01' }, { date: '2026-01-05' }] }), ['2026-01-01', '2026-01-05'])
})

test('a mosaic yields no dates', () => {
  assert.deepEqual(sceneDates({ type: 'mosaic', headline: 'h', sub: 's' }), [])
})
