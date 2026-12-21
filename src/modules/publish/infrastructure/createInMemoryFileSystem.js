export function createInMemoryFileSystem(files = {}) {
  const store = new Map(Object.entries(files))
  return {
    exists: (path) => store.has(path),
    readText(path) {
      if (!store.has(path)) throw new Error(`ENOENT: ${path}`)
      return store.get(path)
    },
    writeText: (path, text) => store.set(path, text),
    files: store,
  }
}
