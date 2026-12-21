import { IDENTIFIER_PATTERNS } from './sensitivePatterns.js'

export function findIdentifiers(text) {
  return IDENTIFIER_PATTERNS.filter(([, pattern]) => pattern.test(text)).map(([name]) => name)
}
