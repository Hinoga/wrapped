import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computeMedia } from './computeMedia.js'

test('counts by media type, including captioned media', () => {
  const media = computeMedia([{ mediaType: 'image' }, { mediaType: 'image' }, { mediaType: 'gif' }, {}])
  assert.deepEqual(media, { image: 2, video: 0, audio: 0, sticker: 0, document: 0, gif: 1 })
})
