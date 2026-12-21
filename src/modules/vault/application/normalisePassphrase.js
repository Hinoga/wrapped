export function normalisePassphrase(passphrase) {
  return passphrase.toLowerCase().replace(/[\s-]/g, '')
}
