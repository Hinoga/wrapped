import { test } from 'node:test'
import assert from 'node:assert/strict'
import { encryptPayload } from './encryptPayload.js'
import { decryptPayload } from './decryptPayload.js'

test('a wrong passphrase throws wrong-passphrase', async () => {
  const vault = await encryptPayload({ a: 1 }, 'abcd-efgh', 1000)
  await assert.rejects(decryptPayload(vault, 'zzzz-zzzz'), (error) => error instanceof Error && error.message === 'wrong-passphrase')
})

test('case, dashes and spaces in the passphrase are ignored', async () => {
  const vault = await encryptPayload({ a: 1 }, 'abcd-efgh-jkmn', 1000)
  assert.deepEqual(await decryptPayload(vault, 'ABCD EFGH  jkmn'), { a: 1 })
  assert.deepEqual(await decryptPayload(vault, 'abcdefghjkmn'), { a: 1 })
})

test('tampered data throws wrong-passphrase', async () => {
  const vault = await encryptPayload({ a: 1 }, 'abcd', 1000)
  const bytes = Buffer.from(vault.data, 'base64')
  bytes[0] ^= 1
  await assert.rejects(decryptPayload({ ...vault, data: bytes.toString('base64') }, 'abcd'), { message: 'wrong-passphrase' })
})
