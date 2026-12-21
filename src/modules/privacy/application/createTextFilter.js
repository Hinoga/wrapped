import { findIdentifiers } from './findIdentifiers.js'
import { findTopics } from './findTopics.js'
import { matchesExclude } from './matchesExclude.js'

export function createTextFilter(exclude) {
  return (message) =>
    findIdentifiers(message.text).length === 0 &&
    findTopics(message.text).length === 0 &&
    !matchesExclude(exclude, message)
}
