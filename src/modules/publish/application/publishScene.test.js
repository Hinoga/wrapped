import { test } from 'node:test'
import assert from 'node:assert/strict'
import { publishScene } from './publishScene.js'

test('publishes a quote scene with explicit fields only', () => {
  assert.deepEqual(publishScene({ type: 'quote', date: 'd', text: 't', from: 'tu', who: 'Ana' }), { type: 'quote', date: 'd', text: 't', from: 'tu' })
})

test('publishes a moment with explicit fields, a boolean peak and its quote', () => {
  const scene = { type: 'moment', date: 'd', title: 't', caption: 'c', photos: ['a.jpg'], note: 'privado', quote: { date: 'q', text: 'x', from: 'yo', who: 'Leo' } }
  assert.deepEqual(publishScene(scene), {
    type: 'moment', date: 'd', title: 't', caption: 'c', photos: ['a.jpg'], peak: false, scratch: false, quote: { date: 'q', text: 'x', from: 'yo' },
  })
})

test('publishes scratch true only when set', () => {
  assert.equal(publishScene({ type: 'moment', date: 'd', title: 't', caption: 'c', photos: [], scratch: true }).scratch, true)
})

test('publishes peak true and a null quote when absent', () => {
  const published = publishScene({ type: 'moment', date: 'd', title: 't', caption: 'c', photos: [], peak: true })
  assert.equal(published.peak, true)
  assert.equal(published.quote, null)
})

test('publishes a pick with explicit card fields', () => {
  const scene = { type: 'pick', headline: 'h', sub: 's', extra: 'privado', cards: [{ date: 'd', text: 't', from: 'yo', who: 'Ana' }] }
  assert.deepEqual(publishScene(scene), { type: 'pick', headline: 'h', sub: 's', cards: [{ date: 'd', text: 't', from: 'yo' }] })
})

test('publishes a mosaic with headline and sub only', () => {
  assert.deepEqual(publishScene({ type: 'mosaic', headline: 'h', sub: 's', photos: ['x'] }), { type: 'mosaic', headline: 'h', sub: 's' })
})

test('throws on an unknown scene type', () => {
  assert.throws(() => publishScene({ type: 'video' }), /Unknown scene type "video"/)
})
