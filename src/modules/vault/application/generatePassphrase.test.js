import { test } from 'node:test'
import assert from 'node:assert/strict'
import { generatePassphrase } from './generatePassphrase.js'

test('has the xxxx-xxxx-xxxx format from the allowed alphabet', () => {
  for (let index = 0; index < 50; index += 1) {
    assert.match(generatePassphrase(), /^[abcdefghjkmnpqrstuvwxyz23456789]{4}-[abcdefghjkmnpqrstuvwxyz23456789]{4}-[abcdefghjkmnpqrstuvwxyz23456789]{4}$/)
  }
})

test('never uses ambiguous characters', () => {
  const sample = Array.from({ length: 200 }, () => generatePassphrase()).join('')
  assert.doesNotMatch(sample, /[ilo01]/)
})

test('successive passphrases differ', () => {
  assert.notEqual(generatePassphrase(), generatePassphrase())
})
