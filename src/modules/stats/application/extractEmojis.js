const segmenter = new Intl.Segmenter('es', { granularity: 'grapheme' })
const PICTOGRAPH = /\p{Extended_Pictographic}/u

export function extractEmojis(texts, limit = 30) {
  const counts = new Map()
  for (const text of texts) {
    for (const { segment } of segmenter.segment(text)) {
      if (!PICTOGRAPH.test(segment)) continue
      const emoji = segment.replace(/\ufe0f/g, '')
      counts.set(emoji, (counts.get(emoji) ?? 0) + 1)
    }
  }
  return [...counts]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([emoji, count]) => ({ emoji, count }))
}
