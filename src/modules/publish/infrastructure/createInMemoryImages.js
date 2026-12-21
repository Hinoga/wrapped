export function createInMemoryImages() {
  return { toDataUri: async (path) => `data:image/jpeg;base64,${Buffer.from(path).toString('base64')}` }
}
