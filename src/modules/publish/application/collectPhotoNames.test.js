import { test } from 'node:test'
import assert from 'node:assert/strict'
import { collectPhotoNames } from './collectPhotoNames.js'

test('returns unique photo names across scenes in first-seen order', () => {
  const scenes = [
    { type: 'moment', photos: ['a.jpg', 'b.jpg'] },
    { type: 'quote' },
    { type: 'moment', photos: ['b.jpg', 'c.jpg'] },
    { type: 'mosaic' },
  ]
  assert.deepEqual(collectPhotoNames(scenes), ['a.jpg', 'b.jpg', 'c.jpg'])
})

test('returns an empty list when no scene has photos', () => {
  assert.deepEqual(collectPhotoNames([{ type: 'quote' }]), [])
})
