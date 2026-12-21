const PHRASES = {
  te_amo: /\bte\s+a+m+o+\b/g,
  te_quiero: /\bte\s+quier+o+\b/g,
  mi_amor: /\bmi\s+a+m+o+r+\b/g,
  te_extraño: /\bte\s+extra[ñn]+o+\b/g,
  jajaja: /(?:ja|je|ji){2,}/g,
  gracias: /\bgraci+as+\b/g,
  buenos_dias: /\bbuen[oa]?s?\s+d[ií]as?\b/g,
  feliz: /\bfeliz\b/g,
  ya_llegue: /\bya\s+llegu[eé](?![\p{L}])/gu,
  mi_vida: /\bmi\s+vida\b/g,
}

export function countPhrases(texts) {
  const counts = Object.fromEntries(Object.keys(PHRASES).map((name) => [name, 0]))
  for (const text of texts) {
    const lower = text.toLowerCase()
    for (const [name, pattern] of Object.entries(PHRASES)) counts[name] += (lower.match(pattern) ?? []).length
  }
  return counts
}
