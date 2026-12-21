import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readPassphrase } from './readPassphrase.js'
import { createInMemoryFileSystem } from '../infrastructure/createInMemoryFileSystem.js'

test('reads and trims an existing passphrase', () => {
  const fileSystem = createInMemoryFileSystem({ 'p.txt': 'aaaa-bbbb-cccc\n' })
  assert.equal(readPassphrase(fileSystem, 'p.txt'), 'aaaa-bbbb-cccc')
})

test('generates and stores a passphrase when the file is missing', () => {
  const fileSystem = createInMemoryFileSystem()
  const passphrase = readPassphrase(fileSystem, 'p.txt')
  assert.match(passphrase, /^[a-z2-9]{4}(-[a-z2-9]{4}){2}$/)
  assert.equal(fileSystem.readText('p.txt'), `${passphrase}\n`)
})
