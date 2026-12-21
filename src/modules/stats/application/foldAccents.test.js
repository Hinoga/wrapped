import { test } from 'node:test'
import assert from 'node:assert/strict'
import { foldAccents } from './foldAccents.js'

test('removes accents', () => {
  assert.equal(foldAccents('canción días'), 'cancion dias')
})
