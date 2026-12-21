import { test } from 'node:test'
import assert from 'node:assert/strict'
import { guessOptions } from './guessOptions.js'

test('always includes the peak plus three other hours at least three apart from it', () => {
  for (let peak = 0; peak < 24; peak += 1) {
    const options = guessOptions(peak)
    assert.ok(options.includes(peak), `peak ${peak}`)
    assert.equal(options.length, 4, `peak ${peak}`)
    assert.equal(new Set(options).size, 4, `peak ${peak}`)
    for (const hour of options.filter((option) => option !== peak)) assert.ok(Math.abs(hour - peak) >= 3, `peak ${peak} hour ${hour}`)
  }
})

test('returns the options sorted ascending', () => {
  const options = guessOptions(19)
  assert.deepEqual(options, [...options].sort((a, b) => a - b))
})
