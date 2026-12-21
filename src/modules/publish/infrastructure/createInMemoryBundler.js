export function createInMemoryBundler(script = 'window.bundled=true') {
  return { bundle: async () => script }
}
