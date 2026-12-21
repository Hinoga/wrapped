import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

export function createNodeFileSystem() {
  return {
    exists: (path) => existsSync(path),
    readText: (path) => readFileSync(path, 'utf8'),
    writeText(path, text) {
      mkdirSync(dirname(path), { recursive: true })
      writeFileSync(path, text)
    },
  }
}
