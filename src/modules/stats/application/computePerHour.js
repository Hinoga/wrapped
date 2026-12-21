export function computePerHour(messages) {
  const hours = new Array(24).fill(0)
  for (const message of messages) hours[message.hour] += 1
  return hours
}
