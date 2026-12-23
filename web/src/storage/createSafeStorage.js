import { createInMemoryStorage } from './createInMemoryStorage.js'

export function createSafeStorage(open = () => window.localStorage) {
  try {
    const storage = open()
    storage.setItem('wrapped.probe', '1')
    storage.removeItem('wrapped.probe')
    return storage
  } catch {
    return createInMemoryStorage()
  }
}
