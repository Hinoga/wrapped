import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createSafeStorage } from './createSafeStorage.js'
import { createInMemoryStorage } from './createInMemoryStorage.js'

test('uses the real storage when it works', () => {
  const real = createInMemoryStorage()
  const storage = createSafeStorage(() => real)
  storage.setItem('a', '1')
  assert.equal(real.getItem('a'), '1')
})

test('falls back to memory when opening the storage throws', () => {
  const storage = createSafeStorage(() => {
    throw new Error('blocked')
  })
  storage.setItem('a', '1')
  assert.equal(storage.getItem('a'), '1')
})

test('falls back to memory when writing throws', () => {
  const storage = createSafeStorage(() => ({
    getItem: () => null,
    setItem: () => {
      throw new Error('quota')
    },
    removeItem: () => {},
  }))
  storage.setItem('a', '1')
  assert.equal(storage.getItem('a'), '1')
})
