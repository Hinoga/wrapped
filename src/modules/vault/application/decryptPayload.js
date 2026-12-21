import { base64ToBytes } from './base64.js'
import { deriveKey } from './deriveKey.js'

export async function decryptPayload(vault, passphrase) {
  const key = await deriveKey(passphrase, base64ToBytes(vault.salt), vault.iterations)
  let plain
  try {
    plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: base64ToBytes(vault.iv) }, key, base64ToBytes(vault.data))
  } catch {
    throw new Error('wrong-passphrase')
  }
  return JSON.parse(new TextDecoder().decode(plain))
}
