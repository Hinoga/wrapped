import { test } from 'node:test'
import assert from 'node:assert/strict'
import { wordSizeLevel } from './wordSizeLevel.js'
import { WORD_SIZES } from './wordSizes.js'

const levelsOf = (total) => Array.from({ length: total }, (_, rank) => wordSizeLevel(rank, total))

test('there are six size levels', () => {
  assert.equal(WORD_SIZES.length, 6)
})

test('the most used word is the top level and the least used is level 0', () => {
  const levels = levelsOf(33)
  assert.equal(levels[0], 5)
  assert.equal(levels.at(-1), 0)
})

test('every one of the six levels is used with 33 words', () => {
  assert.deepEqual([...new Set(levelsOf(33))].sort(), [0, 1, 2, 3, 4, 5])
})

test('levels never increase as the rank goes down', () => {
  const levels = levelsOf(33)
  for (let rank = 1; rank < levels.length; rank += 1) assert.ok(levels[rank] <= levels[rank - 1])
})

test('only the very top word gets the largest size', () => {
  assert.equal(levelsOf(33).filter((level) => level === 5).length, 1)
})

test('sizes grow with the level', () => {
  for (let level = 1; level < WORD_SIZES.length; level += 1) assert.ok(WORD_SIZES[level] > WORD_SIZES[level - 1])
})

test('a single word is the top level', () => {
  assert.equal(wordSizeLevel(0, 1), 5)
})
