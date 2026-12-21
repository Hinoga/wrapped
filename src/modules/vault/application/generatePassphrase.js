const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789'

export function generatePassphrase(groups = 3, size = 4) {
  const letters = Array.from({ length: groups * size }, () => ALPHABET[crypto.getRandomValues(new Uint32Array(1))[0] % ALPHABET.length])
  return Array.from({ length: groups }, (_, group) => letters.slice(group * size, (group + 1) * size).join('')).join('-')
}
