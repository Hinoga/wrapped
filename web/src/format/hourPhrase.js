export function hourPhrase(hour) {
  const twelve = hour % 12 === 0 ? 12 : hour % 12
  if (hour === 12) return '12 del mediodía'
  if (hour < 6) return `${twelve} de la madrugada`
  if (hour < 12) return `${twelve} de la mañana`
  if (hour < 19) return `${twelve} de la tarde`
  return `${twelve} de la noche`
}
