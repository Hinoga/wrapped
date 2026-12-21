export function dateOfDayNumber(number) {
  return new Date(number * 86400000).toISOString().slice(0, 10)
}
