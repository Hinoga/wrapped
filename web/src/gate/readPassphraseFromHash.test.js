import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readPassphraseFromHash } from './readPassphraseFromHash.js'

test('an empty hash gives null', () => {
  assert.equal(readPassphraseFromHash(''), null)
  assert.equal(readPassphraseFromHash('#'), null)
  assert.equal(readPassphraseFromHash('#  '), null)
})

test('decodes the hash without the leading #', () => {
  assert.equal(readPassphraseFromHash('#abcd-efgh'), 'abcd-efgh')
  assert.equal(readPassphraseFromHash('#abcd%20efgh'), 'abcd efgh')
})

test('a malformed percent sequence gives null', () => {
  assert.equal(readPassphraseFromHash('#%E0'), null)
})
