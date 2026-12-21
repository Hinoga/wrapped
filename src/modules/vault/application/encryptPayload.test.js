import { test } from 'node:test'
import assert from 'node:assert/strict'
import { encryptPayload, DEFAULT_ITERATIONS } from './encryptPayload.js'
import { decryptPayload } from './decryptPayload.js'

const payload = { text: 'mensaje secreto de Ana', n: [1, 2, 3] }

test('round trips through decryptPayload', async () => {
  const vault = await encryptPayload(payload, 'abcd-efgh-jkmn', 1000)
  assert.deepEqual(await decryptPayload(vault, 'abcd-efgh-jkmn'), payload)
})

test('records version and iterations', async () => {
  const vault = await encryptPayload(payload, 'abcd', 1000)
  assert.equal(vault.version, 1)
  assert.equal(vault.iterations, 1000)
})

test('two encryptions of the same payload differ', async () => {
  const first = await encryptPayload(payload, 'abcd', 1000)
  const second = await encryptPayload(payload, 'abcd', 1000)
  assert.notEqual(first.data, second.data)
  assert.notEqual(first.salt, second.salt)
  assert.notEqual(first.iv, second.iv)
})

test('ciphertext does not contain the plaintext', async () => {
  const vault = await encryptPayload(payload, 'abcd', 1000)
  const serialised = JSON.stringify(vault)
  assert.ok(!serialised.includes('secreto'))
  assert.ok(!Buffer.from(vault.data, 'base64').toString('latin1').includes('secreto'))
})

test('the default iteration count is 600000', async () => {
  assert.equal(DEFAULT_ITERATIONS, 600000)
  const vault = await encryptPayload(payload, 'abcd')
  assert.equal(vault.iterations, 600000)
})

test('two default encryptions use different salts', async () => {
  const first = await encryptPayload(payload, 'abcd', 1000)
  const second = await encryptPayload(payload, 'abcd', 1000)
  assert.notEqual(first.salt, second.salt)
})
