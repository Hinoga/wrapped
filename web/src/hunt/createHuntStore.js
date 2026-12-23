const KEY = 'wrapped.hunt.v1'

export function createHuntStore(storage) {
  const read = () => {
    try {
      const value = JSON.parse(storage.getItem(KEY))
      return Array.isArray(value) ? value.filter((id) => typeof id === 'string') : []
    } catch {
      return []
    }
  }
  let found = read()
  return {
    found: () => [...found],
    mark(id) {
      if (found.includes(id)) return false
      found = [...found, id]
      try {
        storage.setItem(KEY, JSON.stringify(found))
      } catch {
        return true
      }
      return true
    },
  }
}
