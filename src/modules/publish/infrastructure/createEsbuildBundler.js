import { build } from 'esbuild'

export function createEsbuildBundler() {
  return {
    async bundle(entry) {
      const result = await build({ entryPoints: [entry], bundle: true, minify: true, format: 'iife', target: ['safari16'], write: false })
      return result.outputFiles[0].text
    },
  }
}
