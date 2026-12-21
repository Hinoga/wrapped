import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sceneSlides } from './sceneSlides.js'

test('builds one slide per scene in config order, indexed by position', () => {
  const config = {
    names: { yo: 'Leo', tu: 'Ana' },
    photos: { 'a.jpg': 'data:a' },
    scenes: [
      { type: 'quote', date: '2026-01-01', text: 'q', from: 'yo' },
      { type: 'moment', date: '2026-01-02', title: 't', caption: 'c', photos: ['a.jpg'], quote: null },
      { type: 'pick', headline: 'h', sub: 's', cards: [] },
      { type: 'mosaic', headline: 'm', sub: 's' },
    ],
  }
  assert.deepEqual(sceneSlides({ config }).map((slide) => slide.id), ['quote-0', 'moment-1', 'pick-2', 'mosaic-3'])
})
