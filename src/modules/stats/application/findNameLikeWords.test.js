import { test } from 'node:test'
import assert from 'node:assert/strict'
import { findNameLikeWords } from './findNameLikeWords.js'

test('flags words mostly capitalised mid sentence', () => {
  assert.deepEqual([...findNameLikeWords(['vi a Leo', 'con Leo hoy', 'dile a Leo'])], ['leo'])
})

test('ignores sentence-initial capitals', () => {
  assert.equal(findNameLikeWords(['Casa. Casa. Casa. Casa']).size, 0)
})

test('ignores words below the minimum or share', () => {
  assert.equal(findNameLikeWords(['vi a Leo', 'con Leo']).size, 0)
  assert.equal(findNameLikeWords(['vi a Leo', 'con Leo', 'dile a Leo', 'leo leo leo leo leo']).size, 0)
})

test('flags a word exactly at the minimum count and share', () => {
  assert.deepEqual([...findNameLikeWords(['vi a Leo', 'con Leo', 'dile a Leo', 'leo leo'])], ['leo'])
})
