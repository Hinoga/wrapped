export function normaliseWord(word) {
  return word
    .toLowerCase()
    .replace(/(.)\1{2,}/gu, '$1')
    .replace(/([aouií])\1/gu, '$1')
}
