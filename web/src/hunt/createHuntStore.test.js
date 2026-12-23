import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHuntStore } from './createHuntStore.js'
import { createInMemoryStorage } from '../storage/createInMemoryStorage.js'
import { createSafeStorage } from '../storage/createSafeStorage.js'
import { huntProgress } from './huntProgress.js'

test('marks an id once and reports whether it was new', () => {
  const store = createHuntStore(createInMemoryStorage())
  assert.equal(store.mark('a'), true)
  assert.equal(store.mark('a'), false)
  assert.deepEqual(store.found(), ['a'])
})

test('a new store reads what was saved', () => {
  const storage = createInMemoryStorage()
  createHuntStore(storage).mark('a')
  assert.deepEqual(createHuntStore(storage).found(), ['a'])
})

test('corrupt saved data starts empty', () => {
  const storage = createInMemoryStorage()
  storage.setItem('wrapped.hunt.v1', '{nope')
  assert.deepEqual(createHuntStore(storage).found(), [])
  storage.setItem('wrapped.hunt.v1', '{"a":1}')
  assert.deepEqual(createHuntStore(storage).found(), [])
})

test('keeps working in memory when storage is blocked', () => {
  const blocked = createSafeStorage(() => {
    throw new Error('blocked')
  })
  const store = createHuntStore(blocked)
  assert.equal(store.mark('a'), true)
  assert.deepEqual(store.found(), ['a'])
})

test('does not lose a find when the write fails', () => {
  const store = createHuntStore({ getItem: () => null, setItem: () => { throw new Error('quota') } })
  assert.equal(store.mark('a'), true)
  assert.deepEqual(store.found(), ['a'])
})

test('progress separates found and missing and detects completion', () => {
  const items = [{ id: 'a' }, { id: 'b' }]
  assert.deepEqual(huntProgress(items, ['a']).missing, [{ id: 'b' }])
  assert.equal(huntProgress(items, ['a']).complete, false)
  assert.equal(huntProgress(items, ['a', 'b', 'x']).complete, true)
  assert.equal(huntProgress([], []).complete, false)
})
