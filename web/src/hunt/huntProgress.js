export function huntProgress(items, foundIds) {
  const found = items.filter((item) => foundIds.includes(item.id))
  return { found, missing: items.filter((item) => !foundIds.includes(item.id)), complete: found.length === items.length && items.length > 0 }
}
