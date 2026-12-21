export function readPassphraseFromHash(hash) {
  try {
    return decodeURIComponent(hash.replace(/^#/, '')).trim() || null
  } catch {
    return null
  }
}
