import { generatePassphrase } from '../../vault/application/generatePassphrase.js'

export function readPassphrase(fileSystem, path) {
  if (fileSystem.exists(path)) return fileSystem.readText(path).trim()
  const passphrase = generatePassphrase()
  fileSystem.writeText(path, `${passphrase}\n`)
  return passphrase
}
