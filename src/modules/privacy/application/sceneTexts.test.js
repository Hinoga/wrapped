import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sceneTexts } from './sceneTexts.js'

test('a quote scene yields its text', () => {
  assert.deepEqual(sceneTexts({ type: 'quote', date: 'd', text: 'hola Ana', from: 'yo' }), ['hola Ana'])
})

test('a moment yields title, caption and quote text, skipping a missing quote', () => {
  const scene = { type: 'moment', title: 't', caption: 'c', quote: { text: 'q' } }
  assert.deepEqual(sceneTexts(scene), ['t', 'c', 'q'])
  assert.deepEqual(sceneTexts({ type: 'moment', title: 't', caption: 'c', quote: null }), ['t', 'c'])
})

test('a pick yields headline, sub and every card text', () => {
  const scene = { type: 'pick', headline: 'h', sub: 's', cards: [{ text: 'a' }, { text: 'b' }] }
  assert.deepEqual(sceneTexts(scene), ['h', 's', 'a', 'b'])
})

test('a mosaic yields headline and sub', () => {
  assert.deepEqual(sceneTexts({ type: 'mosaic', headline: 'h', sub: 's' }), ['h', 's'])
})
