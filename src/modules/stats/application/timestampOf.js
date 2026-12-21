import { dayNumber } from './dayNumber.js'

export function timestampOf(message) {
  return dayNumber(message.date) * 86400000 + ((message.hour * 60 + message.minute) * 60 + message.second) * 1000
}
