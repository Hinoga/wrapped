import { TOPIC_PATTERNS } from './sensitivePatterns.js'

export function findTopics(text) {
  return TOPIC_PATTERNS.filter(([, pattern]) => pattern.test(text)).map(([name]) => name)
}
