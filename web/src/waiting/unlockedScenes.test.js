import { test } from 'node:test'
import assert from 'node:assert/strict'
import { unlockedScenes } from './unlockedScenes.js'

const DATE = '2026-12-24'

test('no scene before the scene date', () => {
  assert.equal(unlockedScenes(DATE, new Date(2026, 11, 23, 23, 59, 59)), 0)
})

test('the first scene opens at midnight of the scene date', () => {
  assert.equal(unlockedScenes(DATE, new Date(2026, 11, 24, 0, 0, 0)), 1)
})

test('each scene opens on its start hour', () => {
  assert.equal(unlockedScenes(DATE, new Date(2026, 11, 24, 10, 59, 59)), 1)
  assert.equal(unlockedScenes(DATE, new Date(2026, 11, 24, 11, 0, 0)), 2)
  assert.equal(unlockedScenes(DATE, new Date(2026, 11, 24, 16, 59, 59)), 2)
  assert.equal(unlockedScenes(DATE, new Date(2026, 11, 24, 17, 0, 0)), 3)
  assert.equal(unlockedScenes(DATE, new Date(2026, 11, 24, 22, 59, 59)), 3)
  assert.equal(unlockedScenes(DATE, new Date(2026, 11, 24, 23, 0, 0)), 4)
})

test('every scene stays open after the scene date', () => {
  assert.equal(unlockedScenes(DATE, new Date(2026, 11, 25, 0, 0, 0)), 4)
})
