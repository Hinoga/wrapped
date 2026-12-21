import { timestampOf } from './timestampOf.js'

export function selectYear(messages, year) {
  return messages
    .filter((message) => message.date.startsWith(`${year}-`))
    .sort((a, b) => timestampOf(a) - timestampOf(b))
}
